export class Achievement {
  constructor({ id, title, description, unlockedAt = null }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.unlockedAt = unlockedAt;
  }

  get unlocked() {
    return Boolean(this.unlockedAt);
  }
}
