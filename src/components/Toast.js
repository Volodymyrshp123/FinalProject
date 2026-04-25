import { BaseComponent } from "../core/BaseComponent.js";

export class Toast extends BaseComponent {
  render(state) {
    this.root.innerHTML = `
      <div class="toast ${state.toast?.visible ? "is-visible" : ""}">
        ${state.toast?.message || ""}
      </div>
    `;
  }
}
