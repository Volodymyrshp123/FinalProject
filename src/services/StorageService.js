import { STORAGE_KEYS } from "../core/constants.js";
import { UserSettings } from "../models/UserSettings.js";

const DATABASE_NAME = "typingTrainerDb";
const DATABASE_VERSION = 1;
const STORE_NAME = "appState";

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
    this.databasePromise = null;
  }

  async initialize() {
    const keys = Object.values(STORAGE_KEYS);

    for (const key of keys) {
      const databaseValue = await this.readFromDatabase(key);

      if (databaseValue !== undefined) {
        this.memoryStore.set(key, databaseValue);
        continue;
      }

      const legacyValue = this.readFromLocalStorage(key);
      if (legacyValue !== undefined) {
        this.memoryStore.set(key, legacyValue);
        await this.writeToDatabase(key, legacyValue);
      }
    }
  }

  readFromLocalStorage(key) {
    try {
      const rawValue = window.localStorage.getItem(key);
      return rawValue ? JSON.parse(rawValue) : undefined;
    } catch {
      return undefined;
    }
  }

  getDatabase() {
    if (!window.indexedDB) {
      return null;
    }

    if (!this.databasePromise) {
      this.databasePromise = new Promise((resolve, reject) => {
        const request = window.indexedDB.open(DATABASE_NAME, DATABASE_VERSION);

        request.onupgradeneeded = () => {
          const database = request.result;

          if (!database.objectStoreNames.contains(STORE_NAME)) {
            database.createObjectStore(STORE_NAME, { keyPath: "key" });
          }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      }).catch(() => null);
    }

    return this.databasePromise;
  }

  async readFromDatabase(key) {
    const database = await this.getDatabase();

    if (!database) {
      return this.memoryStore.get(key);
    }

    return new Promise((resolve) => {
      const transaction = database.transaction(STORE_NAME, "readonly");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(key);

      request.onsuccess = () => resolve(request.result?.value);
      request.onerror = () => resolve(this.memoryStore.get(key));
    });
  }

  async writeToDatabase(key, value) {
    const database = await this.getDatabase();

    if (!database) {
      this.memoryStore.set(key, value);
      return;
    }

    await new Promise((resolve) => {
      const transaction = database.transaction(STORE_NAME, "readwrite");
      const store = transaction.objectStore(STORE_NAME);

      store.put({ key, value });
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => resolve();
    });
  }

  read(key, fallbackValue) {
    return this.memoryStore.has(key) ? this.memoryStore.get(key) : fallbackValue;
  }

  write(key, value) {
    this.memoryStore.set(key, value);
    void this.writeToDatabase(key, value);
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
