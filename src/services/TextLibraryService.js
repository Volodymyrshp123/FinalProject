const WORDS = [
  "tempo", "rhythm", "focus", "signal", "method", "design", "module", "clarity", "typing", "stream",
  "state", "object", "browser", "lesson", "screen", "cursor", "metric", "result", "future", "past",
  "repeat", "motion", "gentle", "letter", "active", "finger", "memory", "anchor", "layout", "switch",
  "quiet", "forest", "sunrise", "vector", "planet", "coding", "script", "logic", "refactor", "single",
  "toggle", "border", "travel", "random", "stable", "rocket", "helper", "strong", "intent", "window",
  "native", "module", "storage", "signal", "status", "runner", "coffee", "bridge", "flight", "system",
  "handle", "simple", "rocket", "yellow", "violet", "systemic", "detailed", "pattern", "factory", "solid",
  "respect", "humble", "timing", "scripted", "balance", "control", "promise", "number", "syntax", "string"
];

const QUOTES = [
  "Швидкість приходить не від поспіху, а від спокійного і точного повторення.",
  "Сліпий друк будується на ритмі: очі бачать текст, а пальці вчаться довіряти пам'яті.",
  "Кожна коротка сесія тренування додає трохи впевненості, навіть якщо прогрес здається непомітним.",
  "Чистий код і чистий друк схожі: менше хаосу, більше передбачуваності та спокою.",
  "Коли зникає зайва напруга, руки починають працювати швидше, ніж очікуєш."
];

const CODE_SNIPPETS = [
  "const speed = Math.round(correctChars / 5 / minutes);",
  "if (accuracy >= 98) { unlockAchievement('accuracy-98'); }",
  "export class TimerService { start(onTick) { this.onTick = onTick; } }",
  "function renderKey(key) { return `<button>${key.primary}</button>`; }",
  "const history = storage.loadHistory().slice(-12).reverse();"
];

export class TextLibraryService {
  getWords(amount, minLength, maxLength, difficultyId = "medium") {
    const filteredWords = WORDS.filter((word) => word.length >= minLength && word.length <= maxLength);
    const selectedWords = Array.from(
      { length: amount },
      () => filteredWords[Math.floor(Math.random() * filteredWords.length)]
    );

    if (difficultyId === "easy") {
      return selectedWords.map((word) => word.toLowerCase());
    }

    if (difficultyId === "medium") {
      return selectedWords.map((word, index) => {
        if ((index + 1) % 6 === 0) {
          return `${word},`;
        }

        return word;
      });
    }

    return selectedWords.map((word, index) => {
      const decoratedWord = index % 5 === 0 ? word.toUpperCase() : word;

      if ((index + 1) % 4 === 0) {
        return `${decoratedWord};`;
      }

      if ((index + 1) % 7 === 0) {
        return `${decoratedWord}-mode`;
      }

      return decoratedWord;
    });
  }

  getQuote(difficultyId = "medium") {
    const baseQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];

    if (difficultyId === "easy") {
      return baseQuote.replace(/[,:;!?]/g, "");
    }

    if (difficultyId === "medium") {
      return baseQuote;
    }

    const extraQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)].replace(/\.$/, "");
    return `${baseQuote} ${extraQuote}: темп, увага, контроль.`;
  }

  getCodeSnippet(difficultyId = "medium") {
    const baseSnippet = CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)];

    if (difficultyId === "easy") {
      return baseSnippet.replace(/[{}[\];]/g, "").replace(/\s+/g, " ").trim();
    }

    if (difficultyId === "medium") {
      return baseSnippet;
    }

    const extraSnippet = CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)];
    return `${baseSnippet} if (ready && count >= 3) { return formatValue(total_sum); } ${extraSnippet}`;
  }
}
