import { DIFFICULTY_LEVELS, TOAST_TIMEOUT } from "../core/constants.js";

export class TypingEngine {
  constructor({
    state,
    storageService,
    timerService,
    statsService,
    textLibraryService,
    progressService,
    audioService,
    themeService,
    strategyFactory,
    keyboardLayout
  }) {
    this.state = state;
    this.storageService = storageService;
    this.timerService = timerService;
    this.statsService = statsService;
    this.textLibraryService = textLibraryService;
    this.progressService = progressService;
    this.audioService = audioService;
    this.themeService = themeService;
    this.strategyFactory = strategyFactory;
    this.keyboardLayout = keyboardLayout;
  }

  bootstrap() {
    const settings = this.storageService.loadSettings();
    const progress = this.progressService.loadProgress();

    this.themeService.apply(settings.theme);

    this.state.setState({
      settings,
      progress,
      typing: {
        text: "",
        title: "",
        description: "",
        characters: [],
        input: "",
        activeKey: null,
        statusMessage: "Налаштуй режим і почни сесію.",
        finished: false
      },
      stats: this.statsService.calculate("", "", 0)
    });

    this.startNewSession();
  }

  startNewSession() {
    const { settings } = this.state.getState();
    const difficulty = DIFFICULTY_LEVELS.find((entry) => entry.id === settings.difficulty) || DIFFICULTY_LEVELS[1];
    const strategy = this.strategyFactory.create(settings.trainingMode);
    const sessionPayload = strategy.generate({
      difficulty,
      libraryService: this.textLibraryService
    });
    const characters = this.statsService.buildCharacterStates(sessionPayload.text, "");
    const activeKey = this.keyboardLayout.findMatchingKey(characters[0]?.character || "");

    this.timerService.reset();
    this.state.setState({
      typing: {
        text: sessionPayload.text,
        title: sessionPayload.title,
        description: sessionPayload.description,
        characters,
        input: "",
        activeKey,
        statusMessage: "Почни друкувати. Таймер стартує з першого символу.",
        finished: false
      },
      stats: this.statsService.calculate(sessionPayload.text, "", 0)
    });
  }

  handleInput(value) {
    const { typing, stats, settings } = this.state.getState();

    if (!typing.text || typing.finished) {
      return;
    }

    const normalizedValue = value.replace(/\r?\n/g, "").slice(0, typing.text.length);

    if (normalizedValue.length === 1 && stats.elapsedSeconds === 0) {
      this.timerService.start((elapsedSeconds) => {
        const latestInput = this.state.getState().typing.input;
        this.syncStats(latestInput, elapsedSeconds);
      });
    }

    this.syncStats(normalizedValue, this.timerService.elapsedSeconds);

    const mismatch =
      normalizedValue.length > 0 &&
      normalizedValue[normalizedValue.length - 1] !== typing.text[normalizedValue.length - 1];
    if (settings.soundEnabled) {
      this.audioService.beep(mismatch ? "error" : "success");
    }
  }

  syncStats(value, elapsedSeconds) {
    const { typing } = this.state.getState();
    const stats = this.statsService.calculate(typing.text, value, elapsedSeconds);
    const characters = this.statsService.buildCharacterStates(typing.text, value);
    const nextCharacter = typing.text[value.length] || "";
    const activeKey = this.keyboardLayout.findMatchingKey(nextCharacter);
    const statusMessage = this.progressService.buildStatusMessage(stats);
    const finished = Array.from(value).length >= Array.from(typing.text).length;

    if (finished) {
      this.timerService.stop();
    }

    this.state.setState({
      typing: {
        ...typing,
        input: value,
        characters,
        activeKey,
        statusMessage,
        finished
      },
      stats
    });

    if (finished) {
      const finalStats = this.statsService.calculate(typing.text, value, this.timerService.elapsedSeconds || elapsedSeconds);
      this.state.patch("stats", finalStats);
      this.finishSession(finalStats);
    }
  }

  finishSession(stats) {
    this.timerService.stop();
    const { settings, typing } = this.state.getState();
    const progress = this.progressService.storeSession(stats, settings);
    const visibleUnlocks = progress.newUnlocks.filter((entry) => entry.justUnlocked);

    this.state.setState({
      progress: {
        history: progress.history,
        achievements: progress.achievements,
        bestWpm: progress.bestWpm,
        bestAccuracy: progress.bestAccuracy,
        sessionsCount: progress.sessionsCount,
        totalXp: progress.totalXp,
        level: progress.level
      },
      typing: {
        ...typing,
        statusMessage: "Речення завершено. Результат збережено, можеш запускати наступний текст."
      },
      toast: visibleUnlocks[0]
        ? {
            visible: true,
            message: `Досягнення відкрито: ${visibleUnlocks[0].title}`
          }
        : null
    });

    if (visibleUnlocks[0]) {
      window.setTimeout(() => {
        const { toast } = this.state.getState();
        if (toast?.visible) {
          this.state.patch("toast", null);
        }
      }, TOAST_TIMEOUT);
    }
  }

  updateSettings(nextSettings) {
    const mergedSettings = {
      ...this.state.getState().settings,
      ...nextSettings
    };

    this.storageService.saveSettings(mergedSettings);
    this.themeService.apply(mergedSettings.theme);
    this.state.patch("settings", mergedSettings);
  }
}
