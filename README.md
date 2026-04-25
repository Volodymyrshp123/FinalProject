# Typing Trainer

## Description

`Typing Trainer` is a browser-based blind typing trainer built with clean JavaScript ES6 modules, plain HTML, and CSS. The application focuses on architectural quality as much as user experience: every entity lives in its own file, state changes are observable, text generation is extensible, and user progress is stored locally between sessions.

The app includes:

- random word practice
- sentence and quote practice
- code snippet practice
- real-time WPM, accuracy, time, error count, and completion rate
- virtual keyboard with active key highlighting
- saved history, best results, levels, XP, and achievements
- theme switching and sound toggles
- progress charts and recent session history

## Installation & Usage

1. Clone the repository.
2. Open the project folder.
3. Run `npm install`.
4. Start the local static server with `npm start`.
5. Open [http://localhost:3000](http://localhost:3000) in the browser.
6. Run logic tests with `npm test`.

## Project Structure

```text
src/
  components/
  core/
  models/
  patterns/
    factory/
    strategy/
  services/
tests/
index.html
styles.css
server.js
```

- `src/core` contains the application state container, base component abstraction, and constants.
- `src/models` contains pure domain models such as settings, achievements, records, and session stats.
- `src/services` contains business logic for timing, statistics, local persistence, charts, progress, themes, and the typing engine.
- `src/components` contains presentation units responsible for isolated UI rendering.
- `src/patterns` contains extensible pattern implementations, especially text generation strategies and the strategy factory.

## Functional Overview

### 1. Text Generation

The trainer supports three training families:

- `words`: generated from filtered random word sets for rhythm practice
- `quotes`: sentence-like content for punctuation and reading flow
- `code`: fragments of JavaScript syntax to improve symbol accuracy

This behavior is implemented through:

- [RandomWordsStrategy.js](./src/patterns/strategy/RandomWordsStrategy.js)
- [QuoteStrategy.js](./src/patterns/strategy/QuoteStrategy.js)
- [CodeStrategy.js](./src/patterns/strategy/CodeStrategy.js)
- [TextStrategyFactory.js](./src/patterns/factory/TextStrategyFactory.js)

### 2. Typing Metrics

The typing engine calculates:

- WPM
- accuracy
- elapsed time
- correct characters
- error count
- completion percentage

The main calculation logic lives in [StatsService.js](./src/services/StatsService.js), while orchestration lives in [TypingEngine.js](./src/services/TypingEngine.js).

### 3. Virtual Keyboard

The UI includes a visual keyboard that highlights:

- the next target key
- the last pressed key

Implementation files:

- [KeyboardLayout.js](./src/models/KeyboardLayout.js)
- [KeyboardView.js](./src/components/KeyboardView.js)

### 4. Progress, History, and Achievements

Each completed session is persisted locally and contributes to:

- history
- best WPM
- best accuracy
- XP and levels
- achievement unlocking

Implementation files:

- [StorageService.js](./src/services/StorageService.js)
- [ProgressService.js](./src/services/ProgressService.js)
- [HistoryChart.js](./src/components/HistoryChart.js)
- [HistoryTable.js](./src/components/HistoryTable.js)
- [AchievementsPanel.js](./src/components/AchievementsPanel.js)

### 5. Settings

The application keeps theme and interaction preferences in local storage:

- visual theme
- sound enabled/disabled
- keyboard visibility
- training mode
- difficulty

Implementation files:

- [UserSettings.js](./src/models/UserSettings.js)
- [SettingsPanel.js](./src/components/SettingsPanel.js)
- [ThemeService.js](./src/services/ThemeService.js)

## Programming Principles

### 1. Single Responsibility Principle

The project separates different responsibilities across narrow modules:

- [TimerService.js](./src/services/TimerService.js) handles time only
- [StatsService.js](./src/services/StatsService.js) calculates metrics only
- [TypingInput.js](./src/components/TypingInput.js) renders and forwards input only
- [KeyboardView.js](./src/components/KeyboardView.js) visualizes keyboard state only

This directly satisfies the requirement to separate timer logic from rendering logic.

### 2. Open/Closed Principle

New text modes can be added without modifying the typing engine:

- implement a new strategy extending [TextGenerationStrategy.js](./src/patterns/strategy/TextGenerationStrategy.js)
- register it in [TextStrategyFactory.js](./src/patterns/factory/TextStrategyFactory.js)

The engine remains unchanged because it depends on the strategy interface, not concrete implementations.

### 3. Liskov Substitution Principle

All concrete text strategies can replace the base strategy contract:

- [RandomWordsStrategy.js](./src/patterns/strategy/RandomWordsStrategy.js)
- [QuoteStrategy.js](./src/patterns/strategy/QuoteStrategy.js)
- [CodeStrategy.js](./src/patterns/strategy/CodeStrategy.js)

Each provides a `generate()` method with the same usage expectations.

### 4. Interface Segregation Principle

Components do not depend on huge service objects with unrelated APIs. For example:

- chart rendering uses [ChartService.js](./src/services/ChartService.js)
- theme changes use [ThemeService.js](./src/services/ThemeService.js)
- text generation uses [TextLibraryService.js](./src/services/TextLibraryService.js)

This avoids “god services” and keeps dependencies focused.

### 5. Dependency Inversion Principle

High-level orchestration in [TypingEngine.js](./src/services/TypingEngine.js) depends on abstractions and injected collaborators rather than constructing everything internally. The engine receives storage, timer, stats, audio, progress, theme, and strategy services through its constructor.

### 6. DRY

Shared constants such as storage keys, themes, keyboard rows, and achievement definitions live in [constants.js](./src/core/constants.js), preventing duplicate literals from spreading across the codebase.

### 7. KISS

The project avoids unnecessary frameworks and keeps the app runnable via one lightweight Node static server in [server.js](./server.js). Complex behavior is decomposed, but the deployment model stays simple.

### 8. Separation of Concerns

The application is divided into independent layers:

- models describe data
- services handle business logic
- components render UI
- patterns encapsulate extensible behavior
- core manages shared application infrastructure

## Design Patterns

### 1. Observer

Files:

- [AppState.js](./src/core/AppState.js)
- [EventEmitter.js](./src/core/EventEmitter.js)
- all UI components in [src/components](./src/components)

Why it was chosen:

When application state changes, many views need to update together: stats, text display, keyboard, chart, achievements, settings, and history. Observer keeps those parts decoupled. Components subscribe to state changes and re-render independently.

### 2. Strategy

Files:

- [TextGenerationStrategy.js](./src/patterns/strategy/TextGenerationStrategy.js)
- [RandomWordsStrategy.js](./src/patterns/strategy/RandomWordsStrategy.js)
- [QuoteStrategy.js](./src/patterns/strategy/QuoteStrategy.js)
- [CodeStrategy.js](./src/patterns/strategy/CodeStrategy.js)

Why it was chosen:

The trainer needs multiple text-generation behaviors with the same external contract. Strategy lets the app switch between word drills, natural sentences, and code snippets without condition-heavy logic inside the engine.

### 3. Singleton

Files:

- [AppState.js](./src/core/AppState.js)
- [StorageService.js](./src/services/StorageService.js)

Why it was chosen:

There should be one authoritative state container and one persistence gateway during application lifetime. Singleton ensures consistency across components and avoids diverging copies of settings or statistics.

### 4. Factory Method

Files:

- [TextStrategyFactory.js](./src/patterns/factory/TextStrategyFactory.js)

Why it was chosen:

The app chooses a strategy by training mode but should not expose construction details to higher-level orchestration. The factory centralizes that selection logic and keeps the engine clean.

## Refactoring Techniques

### 1. Extract Class

Large responsibilities were split into dedicated services and UI components rather than kept in one monolithic script. Example: timer, stats, progress, storage, themes, and charts are all separate classes.

### 2. Extract Method

Typing flow was broken into dedicated operations such as `bootstrap`, `startNewSession`, `handleInput`, `syncStats`, and `finishSession` inside [TypingEngine.js](./src/services/TypingEngine.js).

### 3. Replace Magic Number with Symbolic Constant

Metrics and UI rules use named constants from [constants.js](./src/core/constants.js), such as `WORD_SIZE`, `LEVEL_XP_STEP`, `CHART_LIMIT`, and `TOAST_TIMEOUT`.

### 4. Move Function

Rendering logic lives in components, while calculations moved to services. For instance, `buildCharacterStates` is inside [StatsService.js](./src/services/StatsService.js), and chart normalization lives in [ChartService.js](./src/services/ChartService.js).

### 5. Decompose Conditional

Text generation was split into strategies rather than nested `if/else` chains. The same principle is used in achievement evaluation inside [ProgressService.js](./src/services/ProgressService.js).

### 6. Encapsulate Collection

History, achievements, and settings are loaded and saved through [StorageService.js](./src/services/StorageService.js), which shields the rest of the code from direct persistence details.

### 7. Rename Variable

Intent-revealing names such as `activeKey`, `characters`, `statusMessage`, `trainingMode`, `bestAccuracy`, and `keyboardVisible` improve readability and reduce mental overhead.

## Testing

The project includes a lightweight dependency-free test runner:

- [run-tests.js](./tests/run-tests.js)

Covered logic:

- metric calculation
- character state mapping
- word generation boundaries
- progress persistence and achievement unlocking
- chart normalization

Run with:

```bash
npm test
```

## Git Workflow

### Branch plan

- `feature/init-structure`
- `feature/typing-engine`
- `feature/statistics-storage`
- `feature/ui-components`

### Suggested work split

#### `feature/init-structure`

Scope:

- create HTML shell
- add local static server
- define constants and state container
- add base folders and entrypoint

Example commits:

- `chore: initialize browser project structure`
- `feat: add lightweight static server for local development`
- `feat: introduce global app state and constants module`

#### `feature/typing-engine`

Scope:

- implement strategies and strategy factory
- add timer service and stats calculation
- create typing engine orchestration
- integrate virtual keyboard state

Example commits:

- `feat: add text generation strategies for words quotes and code`
- `feat: implement timer and typing statistics services`
- `feat: add typing engine orchestration for session lifecycle`
- `feat: highlight target keys on virtual keyboard`

#### `feature/statistics-storage`

Scope:

- add local storage gateway
- persist settings and progress
- implement achievements, XP, and history
- render charts and recent sessions

Example commits:

- `feat: persist settings and history in local storage`
- `feat: add progress service with achievements and XP`
- `feat: render session history chart and records table`
- `test: cover progress and metrics services`

#### `feature/ui-components`

Scope:

- add shell layout
- split interface into independent components
- implement settings panel and toast
- finalize responsive styles

Example commits:

- `feat: add modular dashboard components for trainer UI`
- `feat: implement settings and theme switching panel`
- `style: build responsive visual keyboard and chart layout`
- `docs: document architecture principles and development workflow`

## Notes for Final Submission

- The project is intentionally framework-free to foreground architecture and JavaScript design.
- All major modules follow the “one entity, one file” rule.
- The app is suitable for further extension with IndexedDB, multiplayer, lesson packs, or analytics without major rewrites.
