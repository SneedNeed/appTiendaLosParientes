const http = require("http");
const fs = require("fs");
const path = require("path");
const { exec, spawn } = require("child_process");

const config = require("./config");
const { EscPosBuilder } = require("./EscPosBuilder");
const { InvoiceFormatter } = require("./InvoiceFormatter");
const { PrinterConnection } = require("./PrinterConnection");

const ROOT = path.join(__dirname, "..");
const PORT = config.server.port;
const URL_BASE = `http://127.0.0.1:${PORT}`;
const ALLOWED_HOSTS = [`127.0.0.1:${PORT}`, `localhost:${PORT}`];
const MAX_BODY_BYTES = 100_000;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const printer = new PrinterConnection(config.printer);
const formatter = new InvoiceFormatter(config.store);

const sendJson = (response, status, body) => {
  response.writeHead(status, { "Content-Type": MIME_TYPES[".json"], "Cache-Control": "no-store" });
  response.end(JSON.stringify(body));
};

const readJson = (request) =>
  new Promise((resolve, reject) => {
    let body = "";
    request.setEncoding("utf8");
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > MAX_BODY_BYTES) request.destroy();
    });
    request.on("end", () => {
      try {
        resolve(JSON.parse(body || "{}"));
      } catch (error) {
        reject(error);
      }
    });
    request.on("error", reject);
  });

const isValidItem = (item) =>
  typeof item?.name === "string" &&
  item.name.trim() !== "" &&
  Number.isSafeInteger(item.total) &&
  (item.quantity === undefined || Number.isFinite(item.quantity));

const handleApi = async (request, response, route) => {
  if (route === "GET /api/status") {
    return sendJson(response, 200, { connected: await printer.isAvailable() });
  }

  // Requiring JSON stops other websites from sending print jobs to this server
  if (!request.headers["content-type"]?.startsWith("application/json")) {
    return sendJson(response, 415, { error: "Se esperaba JSON" });
  }

  let body;
  try {
    body = await readJson(request);
  } catch {
    return sendJson(response, 400, { error: "JSON inválido" });
  }

  let data;
  if (route === "POST /api/print") {
    if (!Array.isArray(body?.items) || body.items.length === 0 || !body.items.every(isValidItem)) {
      return sendJson(response, 400, { error: "La factura no tiene productos válidos" });
    }
    data = formatter.build({ client: body.client ?? "", items: body.items, cash: body.cash });
  } else if (route === "POST /api/drawer") {
    data = new EscPosBuilder().openCashDrawer().toBuffer();
  } else {
    return sendJson(response, 404, { error: "Ruta no encontrada" });
  }

  try {
    await printer.send(data);
    sendJson(response, 200, { ok: true });
  } catch (error) {
    console.error("Printer error:", error.message);
    sendJson(response, 502, { error: "No hay conexión con la impresora" });
  }
};

const serveFile = (response, pathname) => {
  const notFound = () => {
    response.writeHead(404);
    response.end("Not found");
  };

  let filePath;
  try {
    filePath = path.join(ROOT, decodeURIComponent(pathname === "/" ? "/index.html" : pathname));
  } catch {
    return notFound();
  }

  const relative = path.relative(ROOT, filePath);
  const firstFolder = relative.split(path.sep)[0].toLowerCase();
  const type = MIME_TYPES[path.extname(filePath).toLowerCase()];

  if (relative.startsWith("..") || path.isAbsolute(relative) || firstFolder === "server" || !type) {
    return notFound();
  }

  fs.readFile(filePath, (error, content) => {
    if (error) return notFound();
    response.writeHead(200, { "Content-Type": type, "Cache-Control": "no-cache" });
    response.end(content);
  });
};

const findChrome = () =>
  [process.env.PROGRAMFILES, process.env["PROGRAMFILES(X86)"], process.env.LOCALAPPDATA]
    .filter(Boolean)
    .map((base) => path.join(base, "Google", "Chrome", "Application", "chrome.exe"))
    .find((chromePath) => fs.existsSync(chromePath));

const openBrowser = () => {
  if (process.platform !== "win32") return;

  const chromePath = findChrome();
  if (!chromePath) return exec(`start "" "${URL_BASE}"`);

  spawn(chromePath, [URL_BASE], { detached: true, stdio: "ignore" }).unref();
};

const server = http.createServer((request, response) => {
  if (!ALLOWED_HOSTS.includes(request.headers.host)) {
    response.writeHead(403);
    return response.end();
  }

  const { pathname } = new URL(request.url, URL_BASE);

  if (pathname.startsWith("/api/")) {
    return handleApi(request, response, `${request.method} ${pathname}`).catch((error) => {
      console.error(error);
      sendJson(response, 500, { error: "Error interno" });
    });
  }

  serveFile(response, pathname);
});

server.on("error", (error) => {
  if (error.code !== "EADDRINUSE") throw error;
  console.log(`El puerto ${PORT} ya está en uso: el servidor probablemente ya está abierto.`);
  openBrowser();
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Caja lista en ${URL_BASE}`);
  console.log(`Impresora: ${config.printer.host}:${config.printer.port}`);
  console.log("No cierres esta ventana mientras uses la caja.");
  if (!process.argv.includes("--no-browser")) openBrowser();
});