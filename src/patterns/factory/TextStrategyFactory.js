import { CodeStrategy } from "../strategy/CodeStrategy.js";
import { QuoteStrategy } from "../strategy/QuoteStrategy.js";
import { RandomWordsStrategy } from "../strategy/RandomWordsStrategy.js";

export class TextStrategyFactory {
  constructor() {
    this.strategies = {
      words: new RandomWordsStrategy(),
      quotes: new QuoteStrategy(),
      code: new CodeStrategy()
    };
  }

  create(mode) {
    return this.strategies[mode] || this.strategies.words;
  }
}
