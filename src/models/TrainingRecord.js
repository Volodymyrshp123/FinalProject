export class TrainingRecord {
  constructor({
    id,
    mode,
    difficulty,
    wpm,
    accuracy,
    elapsedSeconds,
    createdAt,
    completed
  }) {
    this.id = id;
    this.mode = mode;
    this.difficulty = difficulty;
    this.wpm = wpm;
    this.accuracy = accuracy;
    this.elapsedSeconds = elapsedSeconds;
    this.createdAt = createdAt;
    this.completed = completed;
  }
}
