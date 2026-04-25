import { BaseComponent } from "../core/BaseComponent.js";
import { APP_THEMES } from "../core/constants.js";

export class SettingsPanel extends BaseComponent {
  constructor(options) {
    super(options);
    this.typingEngine = options.typingEngine;
  }

  bindEvents() {
    const themeSelect = this.root.querySelector("[data-role='theme-select']");
    const keyboardSwitch = this.root.querySelector("[data-role='keyboard-switch']");
    const soundSwitch = this.root.querySelector("[data-role='sound-switch']");

    themeSelect?.addEventListener("change", (event) => {
      this.typingEngine.updateSettings({ theme: event.target.value });
    });

    keyboardSwitch?.addEventListener("click", () => {
      const settings = this.state.getState().settings;
      this.typingEngine.updateSettings({ keyboardVisible: !settings.keyboardVisible });
    });

    soundSwitch?.addEventListener("click", () => {
      const settings = this.state.getState().settings;
      this.typingEngine.updateSettings({ soundEnabled: !settings.soundEnabled });
    });
  }

  render(state) {
    if (!state.settings) {
      return;
    }

    this.root.innerHTML = `
      <div class="card">
        <h2 class="card-title">Налаштування</h2>
        <div class="settings-grid">
          <div class="field">
            <label for="theme-select">Тема оформлення</label>
            <select id="theme-select" class="select" data-role="theme-select">
              ${APP_THEMES.map(
                (theme) =>
                  `<option value="${theme.id}" ${theme.id === state.settings.theme ? "selected" : ""}>${theme.label}</option>`
              ).join("")}
            </select>
          </div>
          <div class="switch-list">
            <div class="switch-row">
              <span>Віртуальна клавіатура</span>
              <button class="switch ${state.settings.keyboardVisible ? "is-on" : ""}" type="button" data-role="keyboard-switch"></button>
            </div>
            <div class="switch-row">
              <span>Звуки натискань</span>
              <button class="switch ${state.settings.soundEnabled ? "is-on" : ""}" type="button" data-role="sound-switch"></button>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindEvents();
  }
}
