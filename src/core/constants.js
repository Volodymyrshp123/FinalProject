export const STORAGE_KEYS = {
  HISTORY: "typingTrainer.history",
  SETTINGS: "typingTrainer.settings",
  BEST: "typingTrainer.best",
  ACHIEVEMENTS: "typingTrainer.achievements"
};

export const APP_THEMES = [
  { id: "sunrise", label: "Sunrise" },
  { id: "midnight", label: "Midnight" },
  { id: "forest", label: "Forest" }
];

export const TRAINING_MODES = [
  { id: "words", label: "Випадкові слова" },
  { id: "quotes", label: "Речення та цитати" },
  { id: "code", label: "Фрагменти коду" }
];

export const DIFFICULTY_LEVELS = [
  { id: "easy", label: "Легко", words: 18, minLength: 3, maxLength: 5, punctuation: false },
  { id: "medium", label: "Середньо", words: 26, minLength: 4, maxLength: 8, punctuation: true },
  { id: "hard", label: "Складно", words: 34, minLength: 5, maxLength: 12, punctuation: true }
];

export const CHART_LIMIT = 12;
export const MAX_HISTORY_ITEMS = 20;
export const WORD_SIZE = 5;
export const ACCURACY_TARGET = 95;
export const LEVEL_XP_STEP = 120;
export const SESSION_REWARD_MULTIPLIER = 2;
export const TOAST_TIMEOUT = 2400;
export const DEFAULT_SESSION_SECONDS = 60;

export const ACHIEVEMENT_DEFINITIONS = [
  {
    id: "first-session",
    title: "Перший ривок",
    description: "Заверши перше тренування."
  },
  {
    id: "speed-40",
    title: "Ритм 40+",
    description: "Досягни швидкості не менше 40 WPM."
  },
  {
    id: "accuracy-98",
    title: "Майже бездоганно",
    description: "Заверши сесію з точністю 98% або більше."
  },
  {
    id: "code-runner",
    title: "Code Runner",
    description: "Заверши тренування в режимі коду."
  },
  {
    id: "consistent",
    title: "Стабільність",
    description: "Заверши 5 сесій."
  }
];

export const KEYBOARD_LAYOUT = [
  [
    { primary: "`", secondary: "~" },
    { primary: "1", secondary: "!" },
    { primary: "2", secondary: "@" },
    { primary: "3", secondary: "#" },
    { primary: "4", secondary: "$" },
    { primary: "5", secondary: "%" },
    { primary: "6", secondary: "^" },
    { primary: "7", secondary: "&" },
    { primary: "8", secondary: "*" },
    { primary: "9", secondary: "(" },
    { primary: "0", secondary: ")" },
    { primary: "-", secondary: "_" },
    { primary: "=", secondary: "+" },
    { primary: "Backspace", width: "wide" }
  ],
  [
    { primary: "Tab", width: "wide" },
    { primary: "q" },
    { primary: "w" },
    { primary: "e" },
    { primary: "r" },
    { primary: "t" },
    { primary: "y" },
    { primary: "u" },
    { primary: "i" },
    { primary: "o" },
    { primary: "p" },
    { primary: "[", secondary: "{" },
    { primary: "]", secondary: "}" },
    { primary: "\\", secondary: "|" }
  ],
  [
    { primary: "Caps", width: "wide" },
    { primary: "a" },
    { primary: "s" },
    { primary: "d" },
    { primary: "f" },
    { primary: "g" },
    { primary: "h" },
    { primary: "j" },
    { primary: "k" },
    { primary: "l" },
    { primary: ";", secondary: ":" },
    { primary: "'", secondary: "\"" },
    { primary: "Enter", width: "wide" }
  ],
  [
    { primary: "Shift", width: "wide" },
    { primary: "z" },
    { primary: "x" },
    { primary: "c" },
    { primary: "v" },
    { primary: "b" },
    { primary: "n" },
    { primary: "m" },
    { primary: ",", secondary: "<" },
    { primary: ".", secondary: ">" },
    { primary: "/", secondary: "?" },
    { primary: "Shift", width: "wide" }
  ],
  [
    { primary: "Ctrl", width: "wide" },
    { primary: "Alt", width: "wide" },
    { primary: "Space", width: "extra-wide" },
    { primary: "Alt", width: "wide" },
    { primary: "Ctrl", width: "wide" }
  ]
];
