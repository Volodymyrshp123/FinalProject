import { EventEmitter } from "./EventEmitter.js";

export class AppState {
  static instance = null;

  static getInstance(initialState = {}) {
    if (!AppState.instance) {
      AppState.instance = new AppState(initialState);
    }

    return AppState.instance;
  }

  constructor(initialState) {
    this.state = initialState;
    this.emitter = new EventEmitter();
  }

  getState() {
    return this.state;
  }

  setState(partialState) {
    this.state = {
      ...this.state,
      ...partialState
    };

    this.emitter.emit("state:changed", this.state);
  }

  patch(path, value) {
    this.state = {
      ...this.state,
      [path]: value
    };

    this.emitter.emit("state:changed", this.state);
  }

  subscribe(handler) {
    return this.emitter.subscribe("state:changed", handler);
  }
}
