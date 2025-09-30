export class Dropdown {
    constructor(rootEl, options = {}) {
        this.root = rootEl;
        this.button = rootEl.querySelector(".dropdown_button");
        this.menu = rootEl.querySelector(".dropdown_menu");
        this.trigger =
            options.trigger || rootEl.getAttribute("data-trigger") || "click";
        this.hoverDelayMs = options.hoverDelayMs ?? 120;
        this.hoverTimer = null;

        this._bindEvents();
    }

    open() {
        this.root.classList.add("dropdown--open");
    }

    close() {
        this.root.classList.remove("dropdown--open");
    }

    toggle() {
        this.root.classList.toggle("dropdown--open");
    }

    _bindEvents() {
        if (!this.button || !this.menu) return;

        if (this.trigger === "click") {
            this.button.addEventListener("click", (e) => {
                e.stopPropagation();
                this.toggle();
            });

            document.addEventListener("click", (e) => {
                if (!this.root.contains(e.target)) this.close();
            });
        }

        if (this.trigger === "hover") {
            this.root.addEventListener("mouseenter", () => {
                clearTimeout(this.hoverTimer);
                this.open();
            });

            this.root.addEventListener("mouseleave", () => {
                clearTimeout(this.hoverTimer);
                this.close();
            });

            // close with escape
            this.root.addEventListener("keydown", (e) => {
                if (e.key === "Escape") this.close();
            });
        }
    }
}

// Auto-bootstrapping helper for many dropdowns
// Why this is reusable: you can sprinkle many div.dropdown blocks in HTML; the same Dropdown class makes each one work. No copy-paste logic.

export function initDropdowns(selector = "[data-dropdown]", options = {}) {
    const nodes = Array.from(document.querySelectorAll(selector));
    return nodes.map((node) => new Dropdown(node, options));
}
