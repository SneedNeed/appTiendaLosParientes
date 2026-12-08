class NumberPrompt {
  #dialog = document.querySelector(".number-prompt");
  #message = this.#dialog.querySelector(".number-prompt-message");
  #input = this.#dialog.querySelector(".number-prompt-input");

    constructor() {
        this.#input.addEventListener("input", () => {
            this.#input.value = this.#format(this.#input.value);
        });

        this.#input.addEventListener("keydown", (e) => {
            if (e.key !== "Enter") return;

            e.preventDefault();
            e.stopPropagation();
            this.#dialog.close("ok");
        });

        this.#dialog
        .querySelector(".number-prompt-cancel")
        .addEventListener("click", () => this.#dialog.close());
    }

    show(message, defaultValue = "") {
        return new Promise((resolve) => {
        this.#message.textContent = message;
        this.#input.value = this.#format(String(defaultValue));
        this.#dialog.returnValue = "";

        this.#dialog.addEventListener("close", () => {
            resolve(this.#dialog.returnValue === "ok" ? this.#input.value : null);
        }, { once: true });

        this.#dialog.showModal();
        this.#input.select();
        });
    }

    #format(text) {
        const digits = text.replace(/\D/g, "");
        return digits ? Number(digits).toLocaleString("es-CO") : "";
    }
}