import { TextGenerationStrategy } from "./TextGenerationStrategy.js";

export class RandomWordsStrategy extends TextGenerationStrategy {
  generate({ difficulty, libraryService }) {
    const words = libraryService.getWords(
      difficulty.words,
      difficulty.minLength,
      difficulty.maxLength,
      difficulty.id
    );
    const text = words.join(" ");

    return {
      title: "Режим слів",
      description: "Рівний ритм і повторюваність для розвитку м'язової пам'яті.",
      text
    };
  }
}
