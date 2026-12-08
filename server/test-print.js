const config = require("./config");
const { InvoiceFormatter } = require("./InvoiceFormatter");
const { PrinterConnection } = require("./PrinterConnection");

const data = new InvoiceFormatter(config.store).build({
  client: "PRUEBA",
  items: [
    { name: "DESECHABLES", total: 1500 },
    { name: "FAB", total: 12500 },
  ],
});

new PrinterConnection(config.printer)
  .send(data)
  .then(() => console.log("Factura de prueba enviada."))
  .catch((error) => {
    console.error(`No se pudo imprimir: ${error.message}`);
    process.exitCode = 1;
  });
