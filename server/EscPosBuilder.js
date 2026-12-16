const NORMAL_LINE_WIDTH = 48; // 576 dots / 12 dots per char
const DOUBLE_LINE_WIDTH = 24;

const Alignment = Object.freeze({ LEFT: 0, CENTER: 1, RIGHT: 2 });

const PC850 = Object.freeze({
  "Ñ": 165, "ñ": 164,
  "Á": 181, "É": 144, "Í": 214, "Ó": 224, "Ú": 233, "Ü": 154,
  "á": 160, "é": 130, "í": 161, "ó": 162, "ú": 163, "ü": 129,
  "¿": 168, "¡": 173, "°": 248,
});

const isPrintable = (char) => char === "\n" || (char >= " " && char <= "~") || char in PC850;

// Also strips control characters, so a product name can never inject printer commands
const sanitize = (text) =>
  Array.from(String(text).normalize("NFC").replace(/[^\S\n]/g, " "), (char) => {
    if (isPrintable(char)) return char;
    const plain = char.normalize("NFD")[0];
    return isPrintable(plain) ? plain : "?";
  }).join("");

class EscPosBuilder {
  #bytes = [];
  #lineWidth = NORMAL_LINE_WIDTH;

  initialize() {
    return this.#command(0x1b, 0x40);
  }

  selectLatinCodePage() {
    return this.#command(0x1b, 0x74, 0x02);
  }

  align(alignment) {
    return this.#command(0x1b, 0x61, alignment);
  }

  setDoubleWidth(enabled) {
    this.#lineWidth = enabled ? DOUBLE_LINE_WIDTH : NORMAL_LINE_WIDTH;
    return this.#command(0x1b, 0x21, enabled ? 0x20 : 0x00);
  }

  setBold(enabled) {
    return this.#command(0x1b, 0x45, enabled ? 1 : 0);
  }

  text(value) {
    for (const char of sanitize(value)) {
      this.#bytes.push(PC850[char] ?? char.charCodeAt(0));
    }
    return this;
  }

  line(value = "") {
    return this.text(`${value}\n`);
  }

  columns(left, right, padding = 0) {
    const leftText = " ".repeat(padding) + sanitize(left).replace(/\n/g, " ");
    const rightText = sanitize(right) + " ".repeat(padding);
    const gap = this.#lineWidth - leftText.length - rightText.length;

    if (gap >= 0) return this.line(leftText + " ".repeat(gap) + rightText);

    return this.line(leftText).line(rightText.padStart(this.#lineWidth));
  }

  feed(lines) {
    return this.text("\n".repeat(lines));
  }

  partialCut() {
    return this.#command(0x1b, 0x69);
  }

  openCashDrawer() {
    return this.#command(0x1b, 0x70, 0x00, 0x19, 0xfa);
  }

  toBuffer() {
    return Buffer.from(this.#bytes);
  }

  #command(...bytes) {
    this.#bytes.push(...bytes);
    return this;
  }
}

module.exports = { EscPosBuilder, Alignment };