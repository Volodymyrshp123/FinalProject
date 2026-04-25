import { TextGenerationStrategy } from "./TextGenerationStrategy.js";

export class CodeStrategy extends TextGenerationStrategy {
  generate({ difficulty, libraryService }) {
    const text = libraryService.getCodeSnippet(difficulty.id);

    return {
      title: "Режим коду",
      description: "Тренує точність на дужках, символах і нетипових поєднаннях.",
      text
    };
  }
}
