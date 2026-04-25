import { BaseComponent } from "../core/BaseComponent.js";

export class ProgressPanel extends BaseComponent {
  render(state) {
    if (!state.progress || !state.stats) {
      return;
    }

    const levelProgress = state.progress.totalXp % 120;

    this.root.innerHTML = `
      <div class="card">
        <h2 class="card-title">Швидкість і прогрес</h2>
        <div class="progress-grid">
          <div class="mini-card">
            Сесій завершено
            <strong>${state.progress.sessionsCount}</strong>
          </div>
          <div class="mini-card">
            Найкращий WPM
            <strong>${state.progress.bestWpm}</strong>
          </div>
          <div class="mini-card">
            Найкраща точність
            <strong>${state.progress.bestAccuracy}%</strong>
          </div>
          <div class="mini-card">
            XP до наступного рівня
            <strong>${Math.max(0, 120 - levelProgress)}</strong>
          </div>
        </div>
      </div>
    `;
  }
}
