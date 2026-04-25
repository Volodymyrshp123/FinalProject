import { StatsPanel } from "./StatsPanel.js";
import { ModeSelector } from "./ModeSelector.js";
import { TextDisplay } from "./TextDisplay.js";
import { TypingInput } from "./TypingInput.js";
import { KeyboardView } from "./KeyboardView.js";
import { ProgressPanel } from "./ProgressPanel.js";
import { HistoryChart } from "./HistoryChart.js";
import { AchievementsPanel } from "./AchievementsPanel.js";
import { SettingsPanel } from "./SettingsPanel.js";
import { HistoryTable } from "./HistoryTable.js";
import { Toast } from "./Toast.js";

export class AppShell {
  constructor({ root, state, chartService, typingEngine }) {
    this.root = root;
    this.state = state;
    this.chartService = chartService;
    this.typingEngine = typingEngine;
    this.components = [];
    this.activeTab = "training";
  }

  mount() {
    this.root.innerHTML = `
      <main class="app-shell">
        <section class="hero hero-compact">
          <article class="hero-card hero-card-compact">
            <div class="hero-topline">
              <div>
                <div class="eyebrow">Architected Typing Trainer</div>
                <h1 class="hero-title hero-title-compact">Тренажер сліпого друку</h1>
              </div>
            </div>
            <div id="stats-panel"></div>
          </article>
        </section>

        <section class="tabs-panel">
          <div class="tabs-nav">
            <button class="tab-button is-active" type="button" data-tab="training">Тренування</button>
            <button class="tab-button" type="button" data-tab="analytics">Аналітика</button>
            <button class="tab-button" type="button" data-tab="settings">Налаштування</button>
          </div>
        </section>

        <section class="layout">
          <div class="tab-content is-active" data-pane="training">
            <div class="stack stack-tight">
              <div class="training-top">
                <div id="text-display"></div>
                <div id="mode-selector"></div>
              </div>
              <div id="typing-input"></div>
              <div id="keyboard-view"></div>
            </div>
          </div>

          <div class="tab-content" data-pane="analytics">
            <div class="layout layout-compact">
              <div class="stack stack-tight">
                <div id="progress-panel"></div>
                <div id="history-chart"></div>
              </div>

              <div class="stack stack-tight">
                <div id="history-table"></div>
                <div id="achievements-panel"></div>
              </div>
            </div>
          </div>

          <div class="tab-content" data-pane="settings">
            <div class="settings-pane">
              <div id="settings-panel"></div>
            </div>
          </div>
        </section>
      </main>
      <div id="toast-root"></div>
    `;

    this.components = [
      new StatsPanel({ root: this.root.querySelector("#stats-panel"), state: this.state }),
      new ModeSelector({ root: this.root.querySelector("#mode-selector"), state: this.state, typingEngine: this.typingEngine }),
      new TextDisplay({ root: this.root.querySelector("#text-display"), state: this.state }),
      new TypingInput({ root: this.root.querySelector("#typing-input"), state: this.state, typingEngine: this.typingEngine }),
      new KeyboardView({ root: this.root.querySelector("#keyboard-view"), state: this.state }),
      new SettingsPanel({ root: this.root.querySelector("#settings-panel"), state: this.state, typingEngine: this.typingEngine }),
      new ProgressPanel({ root: this.root.querySelector("#progress-panel"), state: this.state }),
      new HistoryChart({ root: this.root.querySelector("#history-chart"), state: this.state, chartService: this.chartService }),
      new HistoryTable({ root: this.root.querySelector("#history-table"), state: this.state }),
      new AchievementsPanel({ root: this.root.querySelector("#achievements-panel"), state: this.state }),
      new Toast({ root: this.root.querySelector("#toast-root"), state: this.state })
    ];

    this.components.forEach((component) => component.mount());
    this.bindTabs();
  }

  bindTabs() {
    const buttons = this.root.querySelectorAll("[data-tab]");
    const panes = this.root.querySelectorAll("[data-pane]");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        this.activeTab = button.dataset.tab;

        buttons.forEach((entry) => {
          entry.classList.toggle("is-active", entry.dataset.tab === this.activeTab);
        });

        panes.forEach((pane) => {
          pane.classList.toggle("is-active", pane.dataset.pane === this.activeTab);
        });
      });
    });
  }
}
