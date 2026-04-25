export class BaseComponent {
  constructor({ root, state }) {
    this.root = root;
    this.state = state;
    this.unsubscribe = null;
  }

  mount() {
    this.unsubscribe = this.state.subscribe((nextState) => this.render(nextState));
    this.render(this.state.getState());
  }

  destroy() {
    this.unsubscribe?.();
  }

  render() {
    throw new Error("BaseComponent.render must be implemented");
  }
}
