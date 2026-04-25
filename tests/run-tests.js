import assert from "node:assert/strict";

import { StatsService } from "../src/services/StatsService.js";
import { TextLibraryService } from "../src/services/TextLibraryService.js";
import { ProgressService } from "../src/services/ProgressService.js";
import { ChartService } from "../src/services/ChartService.js";

class FakeStorageService {
  constructor() {
    this.state = {
      history: [],
      achievements: [],
      best: { bestWpm: 0, bestAccuracy: 0, sessionsCount: 0, totalXp: 0 }
    };
  }

  loadHistory() {
    return this.state.history;
  }

  saveHistory(history) {
    this.state.history = history;
  }

  loadAchievements() {
    return this.state.achievements;
  }

  saveAchievements(achievements) {
    this.state.achievements = achievements;
  }

  loadBest() {
    return this.state.best;
  }

  saveBest(best) {
    this.state.best = best;
  }
}

const tests = [
  {
    name: "StatsService calculates WPM and accuracy",
    run() {
      const statsService = new StatsService();
      const stats = statsService.calculate("hello world", "hello worxd", 30);

      assert.equal(stats.correctChars, 10);
      assert.equal(stats.errors, 1);
      assert.equal(stats.accuracy, 91);
      assert.equal(stats.wpm, 4);
    }
  },
  {
    name: "StatsService marks current character state",
    run() {
      const statsService = new StatsService();
      const states = statsService.buildCharacterStates("abc", "a");

      assert.equal(states[0].state, "correct");
      assert.equal(states[1].state, "current");
      assert.equal(states[2].state, "future");
    }
  },
  {
    name: "TextLibraryService returns requested amount of words",
    run() {
      const service = new TextLibraryService();
      const words = service.getWords(5, 3, 8);

      assert.equal(words.length, 5);
      assert.ok(words.every((word) => word.length >= 3 && word.length <= 8));
    }
  },
  {
    name: "ProgressService stores sessions and unlocks first achievement",
    run() {
      const storage = new FakeStorageService();
      const progressService = new ProgressService(storage);
      const result = progressService.storeSession(
        {
          wpm: 42,
          accuracy: 99,
          elapsedSeconds: 65,
          completion: 100,
          errors: 0,
          typedChars: 50
        },
        {
          trainingMode: "code",
          difficulty: "hard"
        }
      );

      assert.equal(result.history.length, 1);
      assert.equal(result.bestWpm, 42);
      assert.ok(result.newUnlocks.some((item) => item.id === "first-session"));
      assert.ok(result.newUnlocks.some((item) => item.id === "speed-40"));
      assert.ok(result.newUnlocks.some((item) => item.id === "accuracy-98"));
      assert.ok(result.newUnlocks.some((item) => item.id === "code-runner"));
    }
  },
  {
    name: "ChartService builds normalized chart bars",
    run() {
      const service = new ChartService();
      const bars = service.buildBars([
        { wpm: 20, accuracy: 92 },
        { wpm: 40, accuracy: 99 }
      ]);

      assert.equal(bars.length, 2);
      assert.equal(bars[0].value, 40);
      assert.ok(bars.every((bar) => bar.height >= 14));
    }
  }
];

let passed = 0;

for (const testCase of tests) {
  try {
    testCase.run();
    passed += 1;
    console.log(`PASS: ${testCase.name}`);
  } catch (error) {
    console.error(`FAIL: ${testCase.name}`);
    console.error(error);
    process.exitCode = 1;
  }
}

console.log(`\n${passed}/${tests.length} tests passed.`);
