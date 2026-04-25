import { BaseComponent } from "../core/BaseComponent.js";
import { KEYBOARD_LAYOUT } from "../core/constants.js";

export class KeyboardView extends BaseComponent {
  render(state) {
    if (!state.settings?.keyboardVisible || !state.typing) {
      this.root.innerHTML = "";
      return;
    }

    const activeKey = (state.typing.activeKey || "").toLowerCase();
    const pressedKey = (state.typing.input.at(-1) === " " ? "space" : state.typing.input.at(-1)?.toLowerCase()) || "";

    this.root.innerHTML = `
      <div class="card">
        <h2 class="card-title">Віртуальна клавіатура</h2>
        <div class="keyboard">
          ${KEYBOARD_LAYOUT.map(
            (row) => `
              <div class="keyboard-row">
                ${row
                  .map((key) => {
                    const primary = key.primary.toLowerCase();
                    const secondary = key.secondary?.toLowerCase();
                    const widthClass = key.width === "extra-wide" ? "is-extra-wide" : key.width === "wide" ? "is-wide" : "";
                    const targetClass = primary === activeKey || secondary === activeKey ? "is-target" : "";
                    const pressedClass = primary === pressedKey || secondary === pressedKey ? "is-pressed" : "";

                    return `
                      <div class="key ${widthClass} ${targetClass} ${pressedClass}">
                        ${key.primary}
                        ${key.secondary ? `<small>${key.secondary}</small>` : ""}
                      </div>
                    `;
                  })
                  .join("")}
              </div>
            `
          ).join("")}
        </div>
      </div>
    `;
  }
}
