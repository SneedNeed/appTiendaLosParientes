module.exports = {
  printer: {
    host: process.env.PRINTER_HOST || "192.168.123.100",
    port: Number(process.env.PRINTER_PORT) || 9100,
  },
  server: {
    port: 3000,
  },
  store: {
    name: 'TIENDA "LOS PARIENTES"',
    headerLines: [
      "NIT 709505950",
      "Calle 27 # 22-188, Manga, Cartagena",
      "Celular 317-6413560 - Fijo: 605-6608316",
    ],
    footerLines: [
      "Domicilios gratis. Gracias por su compra",
      "Medios de pago: NEQUI, DAVIPLATA, TRANS-",
      "FERENCIAS, se reciben TODAS LAS TARJETAS.",
    ],
  },
};
