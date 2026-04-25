import { SessionStats } from "../models/SessionStats.js";
import { WORD_SIZE } from "../core/constants.js";

export class StatsService {
  calculate(targetText, typedText, elapsedSeconds) {
    const safeElapsed = Math.max(elapsedSeconds, 1);
    const targetChars = Array.from(targetText);
    const typedChars = Array.from(typedText);

    let correctChars = 0;
    let errors = 0;

    typedChars.forEach((character, index) => {
      if (character === targetChars[index]) {
        correctChars += 1;
      } else {
        errors += 1;
      }
    });

    const accuracy = typedChars.length === 0 ? 100 : Math.max(0, Math.round((correctChars / typedChars.length) * 100));
    const minutes = safeElapsed / 60;
    const wpm = Math.round(correctChars / WORD_SIZE / minutes);
    const completion = targetChars.length === 0 ? 0 : Math.min(100, Math.round((typedChars.length / targetChars.length) * 100));

    return new SessionStats({
      wpm,
      accuracy,
      elapsedSeconds,
      correctChars,
      typedChars: typedChars.length,
      errors,
      completion
    });
  }

  buildCharacterStates(targetText, typedText) {
    return Array.from(targetText).map((character, index) => {
      const typedCharacter = typedText[index];

      if (typedCharacter == null) {
        return {
          character,
          state: index === typedText.length ? "current" : "future"
        };
      }

      return {
        character,
        state: typedCharacter === character ? "correct" : "incorrect"
      };
    });
  }
}
