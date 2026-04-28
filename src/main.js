import { AppState } from "./core/AppState.js";
import { KeyboardLayout } from "./models/KeyboardLayout.js";
import { StorageService } from "./services/StorageService.js";
import { TimerService } from "./services/TimerService.js";
import { StatsService } from "./services/StatsService.js";
import { TextLibraryService } from "./services/TextLibraryService.js";
import { ProgressService } from "./services/ProgressService.js";
import { AudioService } from "./services/AudioService.js";
import { ThemeService } from "./services/ThemeService.js";
import { ChartService } from "./services/ChartService.js";
import { TypingEngine } from "./services/TypingEngine.js";
import { TextStrategyFactory } from "./patterns/factory/TextStrategyFactory.js";
import { AppShell } from "./components/AppShell.js";

const state = AppState.getInstance({
  settings: null,
  progress: null,
  typing: null,
  stats: null,
  toast: null
});

const storageService = StorageService.getInstance();
await storageService.initialize();

const typingEngine = new TypingEngine({
  state,
  storageService,
  timerService: new TimerService(),
  statsService: new StatsService(),
  textLibraryService: new TextLibraryService(),
  progressService: new ProgressService(storageService),
  audioService: new AudioService(),
  themeService: new ThemeService(),
  strategyFactory: new TextStrategyFactory(),
  keyboardLayout: new KeyboardLayout()
});

const appShell = new AppShell({
  root: document.getElementById("app"),
  state,
  chartService: new ChartService(),
  typingEngine
});

appShell.mount();
typingEngine.bootstrap();
