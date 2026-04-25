export class TimerService {
  constructor() {
    this.intervalId = null;
    this.startedAt = null;
    this.elapsedSeconds = 0;
  }

  start(onTick) {
    if (this.intervalId) {
      return;
    }

    this.startedAt = Date.now() - this.elapsedSeconds * 1000;
    this.intervalId = window.setInterval(() => {
      this.elapsedSeconds = Math.floor((Date.now() - this.startedAt) / 1000);
      onTick(this.elapsedSeconds);
    }, 200);
  }

  stop() {
    window.clearInterval(this.intervalId);
    this.intervalId = null;
  }

  reset() {
    this.stop();
    this.startedAt = null;
    this.elapsedSeconds = 0;
  }
}
