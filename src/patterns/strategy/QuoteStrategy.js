import { TextGenerationStrategy } from "./TextGenerationStrategy.js";

export class QuoteStrategy extends TextGenerationStrategy {
  generate({ difficulty, libraryService }) {
    const text = libraryService.getQuote(difficulty.id);

    return {
      title: "Режим речень",
      description: "Більше пунктуації, природні паузи та реальний ритм мови.",
      text
    };
  }
}
