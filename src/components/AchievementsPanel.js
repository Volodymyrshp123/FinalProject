import { BaseComponent } from "../core/BaseComponent.js";

export class AchievementsPanel extends BaseComponent {
  render(state) {
    if (!state.progress) {
      return;
    }

    this.root.innerHTML = `
      <div class="card">
        <h2 class="card-title">Досягнення</h2>
        <div class="achievements">
          ${state.progress.achievements
            .map(
              (achievement) => `
                <article class="achievement ${achievement.unlocked ? "is-unlocked" : ""}">
                  <strong>${achievement.title}</strong>
                  <div>${achievement.description}</div>
                  <div class="card-description">
                    ${achievement.unlocked ? `Відкрито: ${new Date(achievement.unlockedAt).toLocaleString("uk-UA")}` : "Ще не відкрито"}
                  </div>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
    `;
  }
}
