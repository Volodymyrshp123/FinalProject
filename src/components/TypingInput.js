import { BaseComponent } from "../core/BaseComponent.js";

export class TypingInput extends BaseComponent {
  constructor(options) {
    super(options);
    this.typingEngine = options.typingEngine;
    this.documentEventsBound = false;
    this.handleDocumentKeydown = (event) => {
      const { typing } = this.state.getState();

      if (event.key !== "Enter" || !typing?.finished) {
        return;
      }

      event.preventDefault();
      this.typingEngine.startNewSession();
    };
  }

  bindEvents() {
    const textarea = this.root.querySelector("[data-role='typing-input']");

    if (!this.documentEventsBound) {
      document.addEventListener("keydown", this.handleDocumentKeydown);
      this.documentEventsBound = true;
    }

    textarea?.addEventListener("keydown", (event) => {
      const { typing } = this.state.getState();

      if (event.key !== "Enter") {
        return;
      }

      event.preventDefault();

      if (typing.finished) {
        this.typingEngine.startNewSession();
      }
    });

    textarea?.addEventListener("input", (event) => {
      this.typingEngine.handleInput(event.target.value);
    });
  }

  render(state) {
    if (!state.typing) {
      return;
    }

    this.root.innerHTML = `
      <div class="card card-priority card-input">
        <h2 class="card-title">Поле вводу</h2>
        <div class="input-session-bar">
          <div class="session-chip session-chip-time">
            <span>Таймер</span>
            <strong>${state.stats.elapsedSeconds} c</strong>
          </div>
          <div class="session-chip">
            <span>Швидкість</span>
            <strong>${state.stats.wpm} WPM</strong>
          </div>
          <div class="session-chip">
            <span>Точність</span>
            <strong>${state.stats.accuracy}%</strong>
          </div>
        </div>
        <textarea
          class="typing-input"
          data-role="typing-input"
          placeholder="Почни друкувати тут..."
          spellcheck="false"
          autocomplete="off"
          autocapitalize="off"
          autocorrect="off"
          ${state.typing.finished ? "readonly" : ""}
        ></textarea>
        <div class="status-banner">${state.typing.statusMessage}</div>
      </div>
    `;

    this.bindEvents();

    const textarea = this.root.querySelector("[data-role='typing-input']");
    if (textarea) {
      textarea.value = state.typing.input;
    }

    if (document.activeElement !== textarea && !state.typing.finished) {
      textarea?.focus();
      textarea?.setSelectionRange(state.typing.input.length, state.typing.input.length);
    }
  }

  destroy() {
    if (this.documentEventsBound) {
      document.removeEventListener("keydown", this.handleDocumentKeydown);
      this.documentEventsBound = false;
    }

    super.destroy();
  }
}
