import {
  ACCURACY_TARGET,
  ACHIEVEMENT_DEFINITIONS,
  LEVEL_XP_STEP,
  MAX_HISTORY_ITEMS,
  SESSION_REWARD_MULTIPLIER
} from "../core/constants.js";
import { Achievement } from "../models/Achievement.js";
import { TrainingRecord } from "../models/TrainingRecord.js";

export class ProgressService {
  constructor(storageService) {
    this.storageService = storageService;
  }

  loadProgress() {
    const savedAchievements = this.storageService.loadAchievements();
    const savedBest = this.storageService.loadBest();
    const history = this.storageService.loadHistory();
    const achievements = ACHIEVEMENT_DEFINITIONS.map((definition) => {
      const unlocked = savedAchievements.find((entry) => entry.id === definition.id);
      return new Achievement({
        ...definition,
        unlockedAt: unlocked?.unlockedAt || null
      });
    });

    return {
      history,
      achievements,
      bestWpm: savedBest.bestWpm || 0,
      bestAccuracy: savedBest.bestAccuracy || 0,
      sessionsCount: savedBest.sessionsCount || 0,
      totalXp: savedBest.totalXp || 0,
      level: Math.max(1, Math.floor((savedBest.totalXp || 0) / LEVEL_XP_STEP) + 1)
    };
  }

  storeSession(stats, settings) {
    const record = new TrainingRecord({
      id: `session-${Date.now()}`,
      mode: settings.trainingMode,
      difficulty: settings.difficulty,
      wpm: stats.wpm,
      accuracy: stats.accuracy,
      elapsedSeconds: stats.elapsedSeconds,
      createdAt: new Date().toISOString(),
      completed: stats.completion >= 100
    });

    const history = [record, ...this.storageService.loadHistory()].slice(0, MAX_HISTORY_ITEMS);
    const previousBest = this.storageService.loadBest();
    const totalXp = previousBest.totalXp + Math.max(10, stats.wpm + stats.accuracy / SESSION_REWARD_MULTIPLIER);
    const best = {
      bestWpm: Math.max(previousBest.bestWpm, stats.wpm),
      bestAccuracy: Math.max(previousBest.bestAccuracy, stats.accuracy),
      sessionsCount: previousBest.sessionsCount + 1,
      totalXp
    };

    this.storageService.saveHistory(history);
    this.storageService.saveBest(best);

    const unlockedAchievements = this.unlockAchievements(history, best, record);
    this.storageService.saveAchievements(unlockedAchievements);
    const newUnlocks = unlockedAchievements
      .filter((entry) => entry.justUnlocked)
      .map((entry) => {
        const definition = ACHIEVEMENT_DEFINITIONS.find((item) => item.id === entry.id);
        return {
          ...entry,
          title: definition?.title || entry.id
        };
      });

    return {
      history,
      achievements: ACHIEVEMENT_DEFINITIONS.map((definition) => {
        const unlocked = unlockedAchievements.find((entry) => entry.id === definition.id);
        return new Achievement({
          ...definition,
          unlockedAt: unlocked?.unlockedAt || null
        });
      }),
      bestWpm: best.bestWpm,
      bestAccuracy: best.bestAccuracy,
      sessionsCount: best.sessionsCount,
      totalXp: best.totalXp,
      level: Math.max(1, Math.floor(best.totalXp / LEVEL_XP_STEP) + 1),
      newUnlocks
    };
  }

  unlockAchievements(history, best, record) {
    const current = this.storageService.loadAchievements().map((entry) => ({ ...entry }));
    const mark = (id) => {
      const existing = current.find((entry) => entry.id === id);
      if (existing) {
        return;
      }

      current.push({ id, unlockedAt: new Date().toISOString(), justUnlocked: true });
    };

    if (best.sessionsCount >= 1) {
      mark("first-session");
    }

    if (best.bestWpm >= 40) {
      mark("speed-40");
    }

    if (record.accuracy >= 98 || best.bestAccuracy >= 98) {
      mark("accuracy-98");
    }

    if (record.mode === "code" && record.completed) {
      mark("code-runner");
    }

    if (history.length >= 5) {
      mark("consistent");
    }

    return current.map(({ justUnlocked, ...achievement }) => ({
      ...achievement,
      justUnlocked: Boolean(justUnlocked)
    }));
  }

  buildStatusMessage(stats) {
    if (stats.completion >= 100 && stats.accuracy >= ACCURACY_TARGET) {
      return "Чудовий прохід: текст завершено з дуже доброю точністю.";
    }

    if (stats.errors === 0 && stats.typedChars > 0) {
      return "Без помилок. Тепер поступово додавай швидкість.";
    }

    if (stats.accuracy < 90) {
      return "Спробуй сповільнитись на кілька секунд і повернути контроль над ритмом.";
    }

    return "Рівний темп важливіший за ривки. Тримай стабільний рух пальців.";
  }
}
