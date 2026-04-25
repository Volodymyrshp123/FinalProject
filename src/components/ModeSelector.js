import { BaseComponent } from "../core/BaseComponent.js";
import { DIFFICULTY_LEVELS, TRAINING_MODES } from "../core/constants.js";

export class ModeSelector extends BaseComponent {
  constructor(options) {
    super(options);
    this.typingEngine = options.typingEngine;
  }

  bindEvents() {
    const modeSelect = this.root.querySelector("[data-role='mode-select']");
    const difficultySelect = this.root.querySelector("[data-role='difficulty-select']");
    const newTextButton = this.root.querySelector("[data-role='new-session']");

    modeSelect?.addEventListener("change", (event) => {
      this.typingEngine.updateSettings({ trainingMode: event.target.value });
      this.typingEngine.startNewSession();
    });

    difficultySelect?.addEventListener("change", (event) => {
      this.typingEngine.updateSettings({ difficulty: event.target.value });
      this.typingEngine.startNewSession();
    });

    newTextButton?.addEventListener("click", () => {
      this.typingEngine.startNewSession();
    });
  }

  render(state) {
    if (!state.settings || !state.typing) {
      return;
    }

    this.root.innerHTML = `
      <div class="card card-secondary">
        <h2 class="card-title">Режим тренування</h2>
        <p class="card-description">${state.typing.description || "Оберіть сценарій і запускайте новий текст."}</p>
        <div class="toolbar">
          <div class="field">
            <label for="mode-select">Режим</label>
            <select id="mode-select" class="select" data-role="mode-select">
              ${TRAINING_MODES.map(
                (mode) =>
                  `<option value="${mode.id}" ${mode.id === state.settings.trainingMode ? "selected" : ""}>${mode.label}</option>`
              ).join("")}
            </select>
          </div>
          <div class="field">
            <label for="difficulty-select">Складність</label>
            <select id="difficulty-select" class="select" data-role="difficulty-select">
              ${DIFFICULTY_LEVELS.map(
                (level) =>
                  `<option value="${level.id}" ${level.id === state.settings.difficulty ? "selected" : ""}>${level.label}</option>`
              ).join("")}
            </select>
          </div>
        </div>
        <div class="button-row">
          <button class="primary-button" type="button" data-role="new-session">Новий текст</button>
          <span class="badge">${state.typing.title || "Підготовка..."}</span>
          <span class="badge">Прогрес: ${state.stats.completion}%</span>
        </div>
      </div>
    `;

    this.bindEvents();
  }
}
