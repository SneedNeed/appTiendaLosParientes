const { EscPosBuilder, Alignment } = require("./EscPosBuilder");

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

const NAME_WIDTH = 20;
const QUANTITY_WIDTH = 5;
const UNIT_WIDTH = 10;
const TOTAL_WIDTH = 13;

const pad = (value) => String(value).padStart(2, "0");

const formatDate = (date) => {
  const hours = date.getHours() % 12 || 12;
  const period = date.getHours() >= 12 ? "pm" : "am";
  return `${pad(date.getDate())}/${MONTHS[date.getMonth()]}/${date.getFullYear()} ` +
    `${hours}:${pad(date.getMinutes())}:${pad(date.getSeconds())} ${period}`;
};

const formatPrice = (value) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const row = (name, quantity, unit, total) =>
  name.padEnd(NAME_WIDTH) +
  String(quantity).padStart(QUANTITY_WIDTH) +
  String(unit).padStart(UNIT_WIDTH) +
  String(total).padStart(TOTAL_WIDTH);

class InvoiceFormatter {
  #store;

  constructor(store) {
    this.#store = store;
  }

  build({ client = "", items, cash = 0, date = new Date() }) {
    const builder = new EscPosBuilder();

    this.#header(builder);

    builder
      .align(Alignment.LEFT)
      .line(`Fecha de venta: ${formatDate(date)}`)
      .line(`Cliente: ${client}`)
      .line()
      .line(row("PRODUCTO", "CANT", "V.UNIT", "TOTAL"));

    let total = 0;
    for (const item of items) {
      this.#itemRow(builder, item);
      total += item.total;
    }

    builder
      .line()
      .line(`CANTIDAD DE PRODUCTOS: ${items.length}`)
      .setDoubleWidth(true)
      .columns("      TOTAL", `$ ${formatPrice(total)}`)
      .setDoubleWidth(false);

    if (cash > 0 && cash >= total) {
      builder
        .line()
        .columns("BILLETE PARA PAGO:", `$ ${formatPrice(cash)}`)
        .setDoubleWidth(true)
        .columns("VUELTO:", `$ ${formatPrice(cash - total)}`)
        .setDoubleWidth(false);
    }

    this.#footer(builder);

    return builder.feed(7).partialCut().toBuffer();
  }

  #itemRow(builder, { name, quantity = 1, unitPrice, total }) {
    const cleanName = name.normalize("NFC").trim();
    const unit = unitPrice ?? (quantity > 0 ? Math.round(total / quantity) : total);
    const fits = cleanName.length < NAME_WIDTH;

    if (!fits) builder.line(cleanName);
    builder.line(row(fits ? cleanName : "", quantity, formatPrice(unit), formatPrice(total)));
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