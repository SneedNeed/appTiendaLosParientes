const net = require("net");

net
  .createServer((socket) => {
    const chunks = [];
    socket.on("data", (chunk) => chunks.push(chunk));
    socket.on("end", () => {
      if (chunks.length === 0) return;
      const text = Buffer.concat(chunks)
        .toString("latin1")
        .replace(/\x1b(@|i|p[\s\S]{3}|[ta!][\s\S])/g, "");
      console.log("----- TICKET RECIBIDO -----");
      console.log(text.trimEnd());
    });
    socket.on("error", () => {});
  })
  .listen(9100, "127.0.0.1", () => console.log("Impresora simulada en 127.0.0.1:9100"));
