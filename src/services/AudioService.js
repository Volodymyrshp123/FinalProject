export class AudioService {
  constructor() {
    this.audioContext = null;
  }

  beep(type = "success") {
    if (!window.AudioContext && !window.webkitAudioContext) {
      return;
    }

    if (!this.audioContext) {
      const Context = window.AudioContext || window.webkitAudioContext;
      this.audioContext = new Context();
    }

    const oscillator = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    oscillator.connect(gain);
    gain.connect(this.audioContext.destination);

    oscillator.frequency.value = type === "error" ? 220 : 420;
    gain.gain.value = type === "error" ? 0.02 : 0.01;

    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.06);
  }
}
