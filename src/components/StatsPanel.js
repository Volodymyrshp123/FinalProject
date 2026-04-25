import { BaseComponent } from "../core/BaseComponent.js";

export class StatsPanel extends BaseComponent {
  render(state) {
    if (!state.stats || !state.progress) {
      return;
    }

    this.root.innerHTML = `
      <div class="quick-grid quick-grid-compact">
        <article class="stat-card">
          <span>Швидкість</span>
          <strong>${state.stats.wpm} WPM</strong>
        </article>
        <article class="stat-card">
          <span>Точність</span>
          <strong>${state.stats.accuracy}%</strong>
        </article>
        <article class="stat-card">
          <span>Час</span>
          <strong>${state.stats.elapsedSeconds} c</strong>
        </article>
        <article class="stat-card">
          <span>Рівень</span>
          <strong>${state.progress.level}</strong>
        </article>
      </div>
    `;
  }
}
