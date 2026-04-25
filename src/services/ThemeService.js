export class ThemeService {
  apply(theme) {
    document.body.dataset.theme = theme;
  }
}
