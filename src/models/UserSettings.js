import { APP_THEMES, DIFFICULTY_LEVELS, TRAINING_MODES } from "../core/constants.js";

export class UserSettings {
  constructor({
    theme = APP_THEMES[0].id,
    soundEnabled = true,
    keyboardVisible = true,
    trainingMode = TRAINING_MODES[0].id,
    difficulty = DIFFICULTY_LEVELS[1].id,
    sessionLength = 60
  } = {}) {
    this.theme = theme;
    this.soundEnabled = soundEnabled;
    this.keyboardVisible = keyboardVisible;
    this.trainingMode = trainingMode;
    this.difficulty = difficulty;
    this.sessionLength = sessionLength;
  }
}
