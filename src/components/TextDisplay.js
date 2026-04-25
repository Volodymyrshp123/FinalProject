import { BaseComponent } from "../core/BaseComponent.js";

const STATE_CLASS_MAP = {
  correct: "char-correct",
  incorrect: "char-incorrect",
  current: "char-current",
  future: "char-future"
};

export class TextDisplay extends BaseComponent {
  render(state) {
    if (!state.typing) {
      return;
    }

    this.root.innerHTML = `
      <div class="card card-priority card-text">
        <h2 class="card-title">Текст для набору</h2>
        <div class="text-display" aria-live="polite">
          ${state.typing.characters
            .map((entry) => `<span class="${STATE_CLASS_MAP[entry.state]}">${entry.character === " " ? "&nbsp;" : entry.character}</span>`)
            .join("")}
        </div>
        <div class="session-meta">
          <span class="badge">Символів правильно: ${state.stats.correctChars}</span>
          <span class="badge">Помилки: ${state.stats.errors}</span>
          <span class="badge">${state.typing.finished ? "Текст завершено" : "Активна сесія"}</span>
        </div>
      </div>
    `;
  }
}
