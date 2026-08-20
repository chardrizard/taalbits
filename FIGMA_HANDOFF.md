# Taalbits Figma Handoff

> **Superseded.** This documents the Figma file built against the pre-2026-08-20 UI (DM Sans,
> `#0F1117`, green/red feedback, footer hint popover). The app now ships direction C3 — see
> `SPEC.md` and the "Design system" section of `CLAUDE.md`. The token tables and component
> specs below no longer match the code. Kept for history; redo the Figma work before using it
> for handoff again.

Date: 2026-05-26

Figma file: https://www.figma.com/design/cwryIVm6NXdUgmvRIIV48v/Krachtreinen

This document summarizes the Figma work done for the Taalbits / Krachtreinen design system so future sessions can pick up without reconstructing the thread.

## Source Context

The implementation source of truth is the local vanilla app:

- `index.html` - all UI, CSS, JS, and routing
- `data/themes.json` - theme registry, labels, emoji, colors, and fill-in theme type
- `data/*.json` - quiz content

The original Figma source screen was the home/category screen:

- `Screen / componentized`
- Node `2:13`

The repo's quiz UI starts around the quiz CSS and render functions in `index.html`:

- `.quiz`, `.quiz-top`, `.quiz-body`, `.quiz-footer`
- `.option-btn`
- `.fill-input-wrap`
- `.feedback`
- `.results`
- `.review`
- `renderQuiz()`
- `renderMCQuestion()`
- `renderFillQuestion()`
- `renderResults()`
- `renderReview()`

## Figma Pages

### `Components`

Existing component page. It now contains both the home/category components and quiz-flow components.

Home/category components:

- `Badge`
- `Icon Tile / Small`
- `Icon Tile / Large`
- `Theme Card / Compact`
- `Theme Card / Detailed`

Quiz-flow components:

- `Count Option`
- `Quiz Header`
- `Answer Option`
- `Fill Answer Input`
- `Feedback Banner`
- `Hint Disclosure`
- `Bottom Action Bar`
- `Result Summary`
- `Review Card`

### `Quiz Flow`

New page created for composed quiz screens.

It contains a horizontal auto-layout frame:

- `Quiz Flow Screens`

Inside it are seven mobile screen specs:

- `Spec / Count Select`
- `Spec / MC Question`
- `Spec / MC Feedback Wrong`
- `Spec / Fill Question`
- `Spec / Fill Feedback Wrong`
- `Spec / Results`
- `Spec / Review`

Each spec contains a 375 x 812 mobile screen frame.

## Foundation Variables

Local variable collection:

- `Kracht / Foundations`

Current starter variables:

- `color/surface/base`
- `color/surface/card`
- `color/surface/icon`
- `color/surface/badge`
- `color/text/primary`
- `color/text/secondary`
- `color/text/muted`
- `color/border/subtle`
- `color/accent/default`
- `radius/card`
- `radius/icon/sm`
- `radius/icon/lg`
- `space/2`
- `space/3`
- `space/4`
- `space/5`
- `space/6`
- `space/7`

These are starter foundations. They are reused where practical, but not every component property is fully bound yet.

## Quiz Components

### `Count Option`

Used on the count-selection screen.

Text properties:

- `Value`
- `Label`

Examples:

- `10` / `vragen`
- `20` / `vragen`
- `Alles` / `alle vragen`

### `Quiz Header`

Used at the top of quiz screens.

Includes:

- Back button
- Theme label
- Question counter
- Progress bar
- Score pills

Text properties:

- `Theme`
- `Counter`

Examples:

- `🚪 -komen`
- `🔗 Preposities`
- `1 / 10`

### `Answer Option`

Component set for multiple-choice answers.

Variants:

- `State=Default`
- `State=Correct`
- `State=Wrong`
- `State=Revealed Correct`
- `State=Disabled`

Text properties:

- `Key`
- `Text`

Recommended use:

- Stack four instances vertically in an auto-layout `Options` frame
- Use `Correct` or `Revealed Correct` for the correct answer after submitting
- Use `Wrong` only for the learner's selected incorrect option

### `Fill Answer Input`

Component set for fill-in/preposition questions.

Variants:

- `State=Default`
- `State=Correct`
- `State=Wrong`
- `State=Disabled`

Text property:

- `Value`

Recommended use:

- Use this instead of `Answer Option` for themes with `type: "fill"` in `data/themes.json`
- Add a separate correct-answer reveal line after wrong submissions

### `Feedback Banner`

Component set for quiz feedback after answering.

Variants:

- `Tone=Correct`
- `Tone=Wrong`

Text properties:

- `Label`
- `Text`

Recommended use:

- Use only inside question/answer feedback screens
- Do not reuse this for review/history cards

### `Hint Disclosure`

Component set for the hint control and open hint popover state.

Variants:

- `State=Closed`
- `State=Open`
- `State=Disabled`

Text property:

- `Text`

Recommended use:

- Use `Closed` in normal question states
- Use `Open` when showing the hint popover
- Use `Disabled` after the question has been answered

### `Bottom Action Bar`

Component set for the footer action area.

Variants:

- `State=Disabled`
- `State=Next`
- `State=Results`

Text property:

- `CTA Label`

Examples:

- `Volgende →`
- `Resultaten bekijken`

### `Result Summary`

Used for the final results screen.

Text properties:

- `Score`
- `Message`

Current component includes:

- Emoji
- Score
- Score label
- Message
- Stats row
- Action buttons

### `Review Card`

Used for wrong-answer review and history-style content.

Text properties:

- `Tag`
- `Question`
- `Answer`

Recommended use:

- Keep separate from `Feedback Banner`
- Use for `Foute antwoorden` and historical wrong-answer lists

## Created Quiz Screens

### `Screen / Count Select`

Composed with:

- Text stack
- `Count Option` instances
- Auto-layout count grid

Purpose:

- Represents the count-selection view before starting a quiz.

### `Screen / MC Question`

Composed with:

- `Quiz Header`
- Question meta
- Question sentence
- Four `Answer Option` instances
- `Bottom Action Bar` in disabled state

Purpose:

- Represents a multiple-choice question before answering.

### `Screen / MC Feedback Wrong`

Composed with:

- `Quiz Header`
- Four `Answer Option` instances
- Correct answer revealed
- Wrong selected answer highlighted
- `Feedback Banner` in wrong state
- `Bottom Action Bar` in next state

Purpose:

- Represents the answered wrong state for multiple-choice questions.

### `Screen / Fill Question`

Composed with:

- `Quiz Header`
- Question meta
- Question sentence
- `Fill Answer Input`
- `Bottom Action Bar` in disabled state

Purpose:

- Represents a fill-in/preposition question before answering.

### `Screen / Fill Feedback Wrong`

Composed with:

- `Quiz Header`
- `Fill Answer Input` in wrong state
- Correct-answer reveal text
- `Feedback Banner` in wrong state
- `Bottom Action Bar` in next state

Purpose:

- Represents the answered wrong state for fill-in questions.

### `Screen / Results`

Composed with:

- `Result Summary`

Purpose:

- Represents the final score/result screen.

### `Screen / Review`

Composed with:

- Review header
- Back button
- `Review Card`
- Auto-layout review list

Purpose:

- Represents the wrong-answer review screen.

## Design Decisions

### Accent Colors

Theme accent colors remain instance-level overrides.

Do not create variants like:

- `Accent=Green`
- `Accent=Purple`
- `Accent=Blue`

Reason: each theme has its own color, and variants would create noisy component APIs.

### Auto Layout

The `Quiz Flow` page was created with auto-layout wrappers throughout:

- Overall screen row
- Spec wrappers
- Mobile screen frames
- Quiz body sections
- Options stacks
- Count grid
- Review list

This makes the page closer to how the real app is structured.

### Question Area

There is intentionally no `Question Card` surface.

Reason: in the repo, the question area is unframed. It is a stack of meta text, prompt, answer controls, and optional feedback inside the quiz shell.

### Feedback vs Review

`Feedback Banner` and `Review Card` are separate components.

Reason: feedback is an in-flow response immediately after answering; review cards are compact content items used for wrong-answer lists/history.

### Home Grid

The home/category grid remains explicit rows in Figma.

Reason: Figma wrapping can become fragile with fractional widths, strokes, and fixed-height mobile cards. The production app can still map this to CSS grid.

## Current Limitations

- Variable binding is partial. A later pass should bind fills, strokes, radii, and spacing more comprehensively.
- `Quiz Header` score values are visual sublayers, not exposed as text properties yet.
- `Result Summary` exposes score and message, but not all stat/action labels.
- `Review` screen uses a local back button rather than a dedicated reusable navigation component.
- Correct feedback and hint-open composed screens were not added yet, though the components support those states.

## Suggested Next Pass

1. Bind quiz components more deeply to `Kracht / Foundations`.
2. Expose additional text properties for:
   - score pills in `Quiz Header`
   - stat values and labels in `Result Summary`
   - action labels in `Result Summary`
3. Add composed screens for:
   - MC correct feedback
   - Fill correct feedback
   - Hint open state
   - Empty history state
4. Consider creating a small `Back Button` component if it repeats beyond quiz/review screens.
5. Replace local icon/emoji tiles inside cards with nested `Icon Tile` instances if stricter reuse is needed.

## Figma Node Reference

Useful page/node ids from this pass:

- `Components` page: `15:21`
- `Quiz Flow` page: `28:77`
- `Screen / componentized`: `2:13`
- `Answer Option`: `23:118`
- `Fill Answer Input`: `23:135`
- `Feedback Banner`: `23:142`
- `Hint Disclosure`: `23:161`
- `Bottom Action Bar`: `23:183`
- `Result Summary`: `23:184`
- `Review Card`: `23:206`

