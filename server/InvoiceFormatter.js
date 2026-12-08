const { EscPosBuilder, Alignment } = require("./EscPosBuilder");

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

const pad = (value) => String(value).padStart(2, "0");

const formatDate = (date) => {
  const hours = date.getHours() % 12 || 12;
  const period = date.getHours() >= 12 ? "pm" : "am";
  return `${pad(date.getDate())}/${MONTHS[date.getMonth()]}/${date.getFullYear()} ` +
    `${hours}:${pad(date.getMinutes())}:${pad(date.getSeconds())} ${period}`;
};

const formatPrice = (value) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

class InvoiceFormatter {
  #store;

  constructor(store) {
    this.#store = store;
  }

  build({ client = "", items, date = new Date() }) {
    const builder = new EscPosBuilder();

    this.#header(builder);

    builder
      .align(Alignment.LEFT)
      .line(`Fecha de venta: ${formatDate(date)}`)
      .line(`Cliente: ${client}`)
      .line()
      .columns("PRODUCTOS", "VALOR", 8);

    let total = 0;
    for (const item of items) {
      const quantity = item.quantity ?? 1;
      const name = quantity === 1 ? item.name : `${quantity} x ${item.name}`;
      builder.columns(name, formatPrice(item.total));
      total += item.total;
    }

    builder
      .line()
      .line(`CANTIDAD DE PRODUCTOS: ${items.length}`)
      .setDoubleWidth(true)
      .columns("      TOTAL", `$ ${formatPrice(total)}`)
      .setDoubleWidth(false);

    this.#footer(builder);

    return builder.feed(7).partialCut().toBuffer();
  }

  #header(builder) {
    builder
      .initialize()
      .selectLatinCodePage()
      .align(Alignment.CENTER)
      .setDoubleWidth(true)
      .line(this.#store.name)
      .setDoubleWidth(false);

    this.#store.headerLines.forEach((text) => builder.line(text));
    builder.line();
  }

  #footer(builder) {
    builder
      .align(Alignment.CENTER)
      .line()
      .text(this.#store.footerLines.join("\n"));
  }
}

module.exports = { InvoiceFormatter };
