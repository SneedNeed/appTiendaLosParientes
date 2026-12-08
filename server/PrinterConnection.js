const net = require("net");

const CHECK_TIMEOUT_MS = 800;
const SEND_TIMEOUT_MS = 5000;
const CLOSE_GRACE_MS = 500;

class PrinterConnection {
  #host;
  #port;
  #queue = Promise.resolve();

  constructor({ host, port }) {
    this.#host = host;
    this.#port = port;
  }

  isAvailable() {
    return this.#enqueue(() => this.#open(null, CHECK_TIMEOUT_MS)).then(
      () => true,
      () => false,
    );
  }

  send(data) {
    return this.#enqueue(() => this.#open(data, SEND_TIMEOUT_MS));
  }

  // The printer handles one connection at a time, so every operation waits its turn
  #enqueue(task) {
    const result = this.#queue.then(task);
    this.#queue = result.catch(() => {});
    return result;
  }

  #open(data, timeoutMs) {
    return new Promise((resolve, reject) => {
      const socket = net.createConnection({ host: this.#host, port: this.#port });
      const timer = setTimeout(() => socket.destroy(new Error("Printer timeout")), timeoutMs);
      let delivered = false;
      let failure = null;

      const onFlushed = () => {
        delivered = true;
        setTimeout(() => socket.destroy(), CLOSE_GRACE_MS).unref();
      };

      socket.once("connect", () => {
        if (data) socket.end(data, onFlushed);
        else socket.end(onFlushed);
      });
      socket.on("error", (error) => (failure = error));
      socket.once("close", () => {
        clearTimeout(timer);
        if (delivered) resolve();
        else reject(failure ?? new Error("Connection closed by the printer"));
      });
      socket.resume();
    });
  }
}

module.exports = { PrinterConnection };
