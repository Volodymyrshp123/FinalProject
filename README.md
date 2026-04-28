# Тренажер сліпого друку

## Опис

Це вебзастосунок для тренування сліпого друку, написаний на чистому JavaScript з використанням ES6-модулів, HTML і CSS. Застосунок дозволяє проходити короткі сесії друку, бачити швидкість і точність у реальному часі, зберігати прогрес локально та переглядати аналітику попередніх спроб.

## Функціонал

У проєкті реалізовано:

- тренування друку для трьох режимів тексту: випадкові слова, речення, фрагменти коду;
- підрахунок `WPM`, точності, кількості помилок, прогресу і часу;
- завершення сесії після набору всього тексту;
- запуск нового тексту кнопкою та клавішею `Enter` після завершення сесії;
- історію сесій;
- найкращі результати;
- рівень і XP;
- досягнення;
- графік історії швидкості;
- локальне збереження даних у `IndexedDB`;
- теми оформлення;
- віртуальну клавіатуру;
- звуковий зворотний зв'язок під час друку.

## Запуск локально

1. Відкрити папку проєкту.
2. Встановити залежності:

```bash
npm install
```

3. Запустити локальний сервер:

```bash
npm start
```

4. Відкрити в браузері:

```text
http://localhost:3000
```

## Структура проєкту

```text
src/
  components/
  core/
  models/
  patterns/
    factory/
    strategy/
  services/
index.html
styles.css
server.js
```

- `src/components` — UI-компоненти.
- `src/core` — базова інфраструктура стану та спільні константи.
- `src/models` — моделі даних.
- `src/patterns` — реалізації патернів проєктування.
- `src/services` — бізнес-логіка, збереження, статистика, графік, таймер, генерація тексту.

## Programming Principles

### 1. Single Responsibility Principle

Кожен клас має одну чітку відповідальність:

- [TimerService.js](./src/services/TimerService.js) відповідає тільки за таймер;
- [StatsService.js](./src/services/StatsService.js) відповідає тільки за обчислення статистики;
- [StorageService.js](./src/services/StorageService.js) відповідає тільки за збереження даних;
- [TypingEngine.js](./src/services/TypingEngine.js) координує життєвий цикл сесії.

### 2. Separation of Concerns

UI і логіка розділені:

- компоненти з [src/components](./src/components) тільки рендерять інтерфейс і обробляють події;
- сервіси з [src/services](./src/services) виконують бізнес-логіку.

### 3. DRY

Спільні значення не дублюються в коді, а винесені в
[constants.js](./src/core/constants.js):

- ключі сховища;
- режими тренування;
- теми;
- досягнення;
- ліміти історії;
- параметри рівнів і метрик.

### 4. KISS

Проєкт запускається без фреймворків і важкої інфраструктури:

- простий HTML;
- один CSS-файл;
- чистий JavaScript;
- невеликий локальний сервер у [server.js](./server.js).

Це спрощує підтримку і локальний запуск.

### 5. Open/Closed Principle

Режими генерації тексту можна розширювати без зміни ядра друку:

- нова стратегія додається в [src/patterns/strategy](./src/patterns/strategy);
- вибір підключається через [TextStrategyFactory.js](./src/patterns/factory/TextStrategyFactory.js).

### 6. Dependency Injection

[TypingEngine.js](./src/services/TypingEngine.js) отримує залежності через конструктор:

- таймер;
- статистику;
- сховище;
- прогрес;
- теми;
- фабрику стратегій;
- бібліотеку текстів.

Завдяки цьому ядро менше пов'язане з конкретними реалізаціями.

## Design Patterns

### 1. Observer

Файли:

- [AppState.js](./src/core/AppState.js)
- [EventEmitter.js](./src/core/EventEmitter.js)
- [BaseComponent.js](./src/core/BaseComponent.js)

Для чого використано:

Коли стан змінюється, компоненти автоматично отримують оновлення і перерендерюються. Це дозволяє не зв'язувати всі частини UI напряму між собою.

### 2. Strategy

Файли:

- [TextGenerationStrategy.js](./src/patterns/strategy/TextGenerationStrategy.js)
- [RandomWordsStrategy.js](./src/patterns/strategy/RandomWordsStrategy.js)
- [QuoteStrategy.js](./src/patterns/strategy/QuoteStrategy.js)
- [CodeStrategy.js](./src/patterns/strategy/CodeStrategy.js)

Для чого використано:

Кожен режим тренування генерує текст по-різному, але має спільний інтерфейс. Це дозволяє легко змінювати поведінку генерації залежно від режиму.

### 3. Factory

Файл:

- [TextStrategyFactory.js](./src/patterns/factory/TextStrategyFactory.js)

Для чого використано:

Фабрика централізує вибір стратегії генерації тексту і знімає цю відповідальність з основного рушія.

### 4. Singleton

Файли:

- [AppState.js](./src/core/AppState.js)
- [StorageService.js](./src/services/StorageService.js)

Для чого використано:

У застосунку повинен бути один глобальний стан і один сервіс збереження. Це забезпечує узгодженість даних між компонентами.

## Refactoring Techniques

### 1. Extract Class

Велика логіка поділена на окремі класи:

- [TypingEngine.js](./src/services/TypingEngine.js)
- [StatsService.js](./src/services/StatsService.js)
- [TimerService.js](./src/services/TimerService.js)
- [ProgressService.js](./src/services/ProgressService.js)
- [StorageService.js](./src/services/StorageService.js)

### 2. Extract Method

У [TypingEngine.js](./src/services/TypingEngine.js) логіка розбита на окремі методи:

- `bootstrap`
- `startNewSession`
- `handleInput`
- `syncStats`
- `finishSession`
- `updateSettings`

### 3. Replace Magic Number with Symbolic Constant

Фіксовані значення винесені в
[constants.js](./src/core/constants.js):

- `WORD_SIZE`
- `MAX_HISTORY_ITEMS`
- `LEVEL_XP_STEP`
- `SESSION_REWARD_MULTIPLIER`
- `TOAST_TIMEOUT`

### 4. Move Function

Обчислення перенесені з UI в сервіси:

- побудова станів символів у [StatsService.js](./src/services/StatsService.js);
- побудова барів графіка у [ChartService.js](./src/services/ChartService.js);
- логіка прогресу і досягнень у [ProgressService.js](./src/services/ProgressService.js).

### 5. Decompose Conditional

Замість великої умовної логіки режими генерації винесені в окремі стратегії:

- [RandomWordsStrategy.js](./src/patterns/strategy/RandomWordsStrategy.js)
- [QuoteStrategy.js](./src/patterns/strategy/QuoteStrategy.js)
- [CodeStrategy.js](./src/patterns/strategy/CodeStrategy.js)

### 6. Encapsulate Collection

Робота з історією, досягненнями та найкращими результатами інкапсульована в
[StorageService.js](./src/services/StorageService.js), а не розкидана по компонентах.

### 7. Rename Variable

У коді використано зрозумілі імена, наприклад:

- `typingEngine`
- `activeKey`
- `trainingMode`
- `bestAccuracy`
- `correctChars`
- `elapsedSeconds`

Це добре видно в
[TypingEngine.js](./src/services/TypingEngine.js) і
[StatsService.js](./src/services/StatsService.js).

## Файли, які реалізують основний функціонал

- [main.js](./src/main.js) — точка входу.
- [AppShell.js](./src/components/AppShell.js) — збірка основного інтерфейсу.
- [TypingEngine.js](./src/services/TypingEngine.js) — керування тренуванням.
- [StorageService.js](./src/services/StorageService.js) — збереження даних у `IndexedDB`.
- [ProgressService.js](./src/services/ProgressService.js) — прогрес, рівні, досягнення.
- [HistoryChart.js](./src/components/HistoryChart.js) — графік історії швидкості.


