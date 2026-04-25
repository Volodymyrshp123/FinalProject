import { CHART_LIMIT } from "../core/constants.js";

export class ChartService {
  buildBars(history) {
    const visibleItems = history.slice(0, CHART_LIMIT).reverse();
    const maxWpm = Math.max(...visibleItems.map((item) => item.wpm), 1);

    return visibleItems.map((item, index) => ({
      label: `${index + 1}`,
      value: item.wpm,
      height: Math.max(14, Math.round((item.wpm / maxWpm) * 100)),
      accent: item.accuracy >= 95 ? "alt" : "base"
    }));
  }
}
