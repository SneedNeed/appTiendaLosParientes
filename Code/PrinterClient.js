class PrinterClient {
  #onStatusChange;
  #intervalMs;
  #timerId = null;
  #running = false;
  #connected = null;

  constructor({ onStatusChange = () => {}, intervalMs = 1000 } = {}) {
    this.#onStatusChange = onStatusChange;
    this.#intervalMs = intervalMs;
  }

  get isConnected() {
    return this.#connected === true;
  }

  start() {
    if (this.#running) return;
    this.#running = true;
    this.#poll();
  }

  stop() {
    this.#running = false;
    clearTimeout(this.#timerId);
  }

  printInvoice(invoice) {
    return this.#post("/api/print", invoice);
  }

  openCashDrawer() {
    return this.#post("/api/drawer", {});
  }

  // setTimeout instead of setInterval: a slow check never overlaps the next one
  async #poll() {
    const connected = await this.#readStatus();
    if (!this.#running) return;

    if (connected !== this.#connected) {
      this.#connected = connected;
      this.#onStatusChange(connected);
    }

    this.#timerId = setTimeout(() => this.#poll(), this.#intervalMs);
  }

  async #readStatus() {
    try {
      const response = await fetch("/api/status", { signal: AbortSignal.timeout(7000) });
      const { connected } = await response.json();
      return connected === true;
    } catch {
      return false;
    }
  }

  async #post(url, body) {
    let response;
    try {
      response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(10000),
      });
    } catch {
      throw new Error("El servidor de impresión no responde. ¿Abriste start.bat?");
    }

    if (!response.ok) {
      const { error } = await response.json().catch(() => ({}));
      throw new Error(error ?? `Error ${response.status}`);
    }
  }
}
