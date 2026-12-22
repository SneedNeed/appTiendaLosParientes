class OptionPrompt {
    #dialog = document.querySelector(".option-prompt");
    #message = this.#dialog.querySelector(".option-prompt-message");
    #buttons = [...this.#dialog.querySelectorAll(".option-prompt-button")];
    #resolve = null;

    constructor() {
        this.#buttons.forEach((button, index) => {
            button.addEventListener("click", () => this.#dialog.close(String(index)));
        });

        this.#dialog.addEventListener("keydown", (e) => {
            if (e.key !== "Enter") return;

            e.preventDefault();
            e.stopPropagation();
            if (!e.repeat) this.#dialog.close("0");
        });

        this.#dialog.addEventListener("close", () => {
            const choice = Number(this.#dialog.returnValue || 0);
            this.#resolve?.(choice);
            this.#resolve = null;
        });
    }

    show(message, firstOption, secondOption, thirdOption = null) {
        return new Promise((resolve) => {
            this.#resolve = resolve;
            this.#message.textContent = message;

            [firstOption, secondOption, thirdOption].forEach((text, index) => {
                this.#buttons[index].textContent = text ?? "";
                this.#buttons[index].hidden = text === null;
            });

            this.#dialog.returnValue = "";
            this.#dialog.showModal();
            this.#buttons[0].focus();
        });
    }
}