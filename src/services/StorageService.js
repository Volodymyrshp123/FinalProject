import { STORAGE_KEYS } from "../core/constants.js";
import { UserSettings } from "../models/UserSettings.js";

export class StorageService {
  static instance = null;

  static getInstance() {
    if (!StorageService.instance) {
      StorageService.instance = new StorageService();
    }

    return StorageService.instance;
  }

  constructor() {
    this.memoryStore = new Map();
  }

  read(key, fallbackValue) {
    try {
      const rawValue = window.localStorage.getItem(key);
      return rawValue ? JSON.parse(rawValue) : fallbackValue;
    } catch {
      return this.memoryStore.has(key) ? this.memoryStore.get(key) : fallbackValue;
    }
  }

  write(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return;
    } catch {
      this.memoryStore.set(key, value);
    }
  }

  loadSettings() {
    return new UserSettings(this.read(STORAGE_KEYS.SETTINGS, {}));
  }

  saveSettings(settings) {
    this.write(STORAGE_KEYS.SETTINGS, settings);
  }

  loadHistory() {
    return this.read(STORAGE_KEYS.HISTORY, []);
  }

  saveHistory(history) {
    this.write(STORAGE_KEYS.HISTORY, history);
  }

  loadAchievements() {
    return this.read(STORAGE_KEYS.ACHIEVEMENTS, []);
  }

  saveAchievements(achievements) {
    this.write(STORAGE_KEYS.ACHIEVEMENTS, achievements);
  }

  loadBest() {
    return this.read(STORAGE_KEYS.BEST, { bestWpm: 0, bestAccuracy: 0, sessionsCount: 0, totalXp: 0 });
  }

  saveBest(best) {
    this.write(STORAGE_KEYS.BEST, best);
  }
}
