export class SessionStats {
  constructor({
    wpm = 0,
    accuracy = 100,
    elapsedSeconds = 0,
    correctChars = 0,
    typedChars = 0,
    errors = 0,
    completion = 0
  } = {}) {
    this.wpm = wpm;
    this.accuracy = accuracy;
    this.elapsedSeconds = elapsedSeconds;
    this.correctChars = correctChars;
    this.typedChars = typedChars;
    this.errors = errors;
    this.completion = completion;
  }
}
