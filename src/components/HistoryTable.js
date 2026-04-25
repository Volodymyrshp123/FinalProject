import { BaseComponent } from "../core/BaseComponent.js";

export class HistoryTable extends BaseComponent {
  render(state) {
    if (!state.progress) {
      return;
    }

    const rows = state.progress.history.slice(0, 6);

    this.root.innerHTML = `
      <div class="card">
        <h2 class="card-title">Останні сесії</h2>
        ${
          rows.length === 0
            ? `<p class="card-description">Історія з'явиться після першого завершеного тексту.</p>`
            : `
              <table class="history-table">
                <thead>
                  <tr>
                    <th>Дата</th>
                    <th>Режим</th>
                    <th>WPM</th>
                    <th>Точність</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows
                    .map(
                      (entry) => `
                        <tr>
                          <td>${new Date(entry.createdAt).toLocaleDateString("uk-UA")}</td>
                          <td>${entry.mode}</td>
                          <td>${entry.wpm}</td>
                          <td>${entry.accuracy}%</td>
                        </tr>
                      `
                    )
                    .join("")}
                </tbody>
              </table>
            `
        }
      </div>
    `;
  }
}
