import { BaseComponent } from "../core/BaseComponent.js";

export class HistoryChart extends BaseComponent {
  constructor(options) {
    super(options);
    this.chartService = options.chartService;
  }

  render(state) {
    if (!state.progress) {
      return;
    }

    const bars = this.chartService.buildBars(state.progress.history);

    this.root.innerHTML = `
      <div class="card">
        <h2 class="card-title">Історія швидкості</h2>
        <div class="history-chart">
          ${
            bars.length === 0
              ? `<span class="card-description">Після першої завершеної сесії тут з'явиться графік.</span>`
              : bars
                  .map(
                    (bar) => `
                      <div class="chart-bar ${bar.accent === "alt" ? "alt" : ""}">
                        <div class="chart-value">${bar.value}</div>
                        <div class="chart-bar-track">
                          <div class="chart-bar-fill" style="height:${bar.height}%"></div>
                        </div>
                        <div class="chart-label">#${bar.label}</div>
                      </div>
                    `
                  )
                  .join("")
          }
        </div>
      </div>
    `;
  }
}
