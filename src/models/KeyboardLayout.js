import { KEYBOARD_LAYOUT } from "../core/constants.js";

export class KeyboardLayout {
  constructor(rows = KEYBOARD_LAYOUT) {
    this.rows = rows;
  }

  findMatchingKey(character) {
    const normalized = character === " " ? "Space" : character.toLowerCase();

    for (const row of this.rows) {
      const key = row.find(
        (entry) => entry.primary.toLowerCase() === normalized || entry.secondary?.toLowerCase() === normalized
      );

      if (key) {
        return key.primary;
      }
    }

    return normalized;
  }
}
