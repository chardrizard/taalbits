# Spec — C3 "Ritme" UI rebuild

> Written before work starts. Confirm before building. Replace when the objective changes.

**Status:** confirmed
**Date:** 2026-08-20
**Design source:** canvas `Taalbits — drie richtingen`, pages 3 and 4 (direction C3 · Zones)

## Goal

Rebuild the Taalbits interface in direction C3: dark near-black surface, single lime accent, answers in the thumb zone, and a hard split between a scrolling text zone and a fixed-height control deck. Same product, same content, same architecture.

## Scope

**In**
- New design tokens, type pairing, and radii in `index.html`.
- Restructure `renderQuiz` into the two-zone layout; delete the hint popover.
- Rework `renderHome`, `renderCountSelect`, `renderResults`, `renderReview`, `renderHistory`.
- New: loading, offline, error and empty states.
- Fill-in deck that survives the on-screen keyboard.
- Shared review-card renderer covering both MC and fill-in answers.

**Out**
- Question content. No edits to `data/*.json` beyond what an open decision below forces.
- Framework, build step, file splits. Still one `index.html` plus `data/`.
- New features, except the ones listed under Open decisions and only once decided.

## Constraints

- All UI logic stays in `index.html`; `data/themes.json` stays the source of truth for themes.
- Installed mobile PWA is the primary target; desktop keyboard support must survive intact.
- Explanatory content stays in the scroll zone, never in the deck. This is the rule from LEARNINGS 2026-07-02 and it is the reason this direction was chosen.
- The deck's height must not change between the unanswered and answered states.

## Changes by area

### 1. Tokens — `index.html:31` (`:root`) and the font link on line 28

| Token | From | To |
| --- | --- | --- |
| `--bg` | `#0F1117` | `#0A0B0A` |
| `--surface` | `#181A20` | `#111312` |
| `--surface-2` | `#1E2028` | `#141614` |
| `--surface-3` | `#252830` | `#17191A` |
| `--ink` | `#E8E9ED` | `#EDEFEA` |
| `--ink-2` | `#A0A3AD` | `#8D9488` |
| `--ink-3` | `#6B6F7B` | `#6E7469` |
| `--ink-4` | `#3E414B` | `#4E534A` |
| `--correct` | `#2D6A4F` | `#C6F24E` |
| `--wrong` | `#C44536` | `#FF7A6B` |
| `--radius` | `12px` | `16px` |
| `--radius-lg` | `16px` | `20px` |
| `--font` | DM Sans | Space Grotesk |
| `--mono` | DM Mono | Space Mono |

New: `--accent: #C6F24E`, `--accent-ink: #0A0B0A`.
Also update `<meta name="theme-color">` and the colors in `site.webmanifest`.

Per-theme `color` in `themes.json` stays, but demotes: it is now only the identity dot on a set tile and the tag colour in review and history. Progress, correct-state and primary buttons all use the accent instead. No data change.

### 2. Quiz screen — `renderQuiz`, `index.html:478`

Today: `.quiz-top` / `.quiz-body` (scrolls) / hint popover (a sibling, outside the body) / `.quiz-footer`.

Target: `.quiz-top` (close, tick bar, combo) / `.quiz-body` (scrolls: label + hint icon, sentence, hint panel, feedback, contrast block) / `.quiz-deck` (fixed height: 2×2 option grid, then the next button).

- Delete `.hint-popover`, `.hint-btn` and their keyframes. The hint renders inside `.quiz-body`, opened from an icon beside the question label.
- `.options` becomes a 2-column grid; option pads are 72px tall.
- Replace `--quiz-footer-height: 82px` with a locked deck height: about 220px for MC, about 136px for fill-in. Set it with `min-height` so answered and unanswered states cannot differ.
- Keep `.quiz` as `position: fixed; inset: 0` and keep the existing `--app-height` / `visualViewport` handling. The fill-in deck depends on it.

### 3. Progress bar becomes tick segments

`.progress-bar` / `.progress-fill` are replaced by N flex segments, coloured per outcome. This needs per-question results, which the app does not currently keep: add `state.results = []` and push `1` or `0` in `selectAnswer` and `submitFillAnswer`.

Edge case the mockups do not cover: "Alles" can mean 343 questions, and 343 segments is a grey smear. Fall back to the continuous bar above about 20 questions. See Open decisions.

### 4. Combo counter

New `state.combo` and `state.bestCombo`. Increment on correct, reset to `0` on wrong, in both answer handlers. Results reads `bestCombo`. No persistence needed for these two.

### 5. Home — `renderHome`, `index.html:441`

- The primary button *is* mix: it replaces the `MIX_THEME` card and calls the mix path directly at 10 questions.
- Fill themes render as one full-width card above the verb grid, keeping the "typen" badge.
- Verb themes stay a 2-column grid, restyled: identity dot, name, question count.
- The history link becomes the bottom bar, showing the stored-wrong count.

### 6. Count select — `renderCountSelect`, `index.html:463`

Keep it as a screen state; give it the sheet visual over a dimmed home. No routing change, no new state. Selection is local to the screen, then one primary button starts the round.

### 7. Results — `renderResults`, `index.html:535`

Score counts up on entry (a short interval, cleared when it lands). Tick bar from `state.results`. Missed sentences render as review cards below. The emoji-and-message block is dropped; the number and the misses carry it.

### 8. Review and history — `renderReview` and `renderHistory`

Both call one `reviewCard(entry)` renderer: struck-through given answer, arrow, correct answer, sentence, tap to open the explanation. History adds a theme tag, a relative date, filter chips and the existing `clearWrongHistory()`.

Fill-in needs one addition: when `acceptedAnswers.length > 1`, an "ook goed" row of variant chips. That means `recordWrongAnswer` (`index.html:319`) must store `acceptedAnswers` alongside `correct`. Records already in localStorage will not have it, so the renderer must treat it as optional.

### 9. Offline

New `online` / `offline` listeners and a banner. `sw.js` already serves `data/*.json` network-first with a cached fallback, so a cached set genuinely works offline and the UI can say so instead of showing the load error.

### 10. Keyboard — `index.html:562`

- A/B/C/D still map to options, now in reading order across the 2×2 grid.
- The arrow-key branch handles only up/down; add left/right for the grid.
- `h` for hint still applies, now toggling the in-body panel.
- Everything else (Enter, Escape, the fill-input branch) is unchanged.

### 11. Service worker

Bump `CACHE_NAME` to `taalbits-v9`. `APP_SHELL` is unchanged: no files are added or removed.

### 12. Accessibility

Skip link, `#sr-announce` and the `pendingFocus` mechanism all stay. `pendingFocus` targets keep their ids (`option-0`, `btn-next`, `fill-input`). The hint icon needs `aria-expanded` and a label. Option pads at 72px and deck buttons at 54px clear the 44px floor.

## Decisions (confirmed 2026-08-20)

1. **Mix includes fill-in questions.** `getCurrentQuizType()` resolves the type per question rather than per theme. Mix draws from every theme, preposities included.
2. **A practice log is added.** One new localStorage key holding the list of days practiced. Streak pill and week bars both read from it. This is the only new persistent state in the redesign.
3. **The replay flow stays**, on results, review and history. Results replays from the in-memory round. Review and history rebuild a round by matching each stored entry back to its question in the theme JSON by sentence; entries that no longer match after a content edit are skipped silently.
4. **The count picker stays**, as a sheet over the dimmed home. `count-select` remains a screen state, so routing is unchanged.
5. **The tick bar falls back** to a continuous progress bar above 20 questions.

Two required changes, confirmed:

- `state.results = []` records `1` or `0` per question, driving the tick bar and the results bar.
- `recordWrongAnswer` stores `acceptedAnswers`; the renderer treats it as optional so records already in localStorage keep working.

## Acceptance

- Every state in `render()` is styled in the new direction: loading, home, count-select, quiz (MC and fill), results, review, history.
- The deck's height is identical before and after answering, verified at 375px wide.
- No explanatory content renders inside the deck.
- Long explanations scroll within the body and never overlap the deck, checked with the longest entry in `halen.json`.
- The fill-in deck stays above the on-screen keyboard on a real device.
- Keyboard paths from the current build still work on desktop.
- Local smoke test at 375×667 and 390×844 before pushing.
- A mixed round can serve both an MC question and a fill-in question in the same run.
- Replaying from history skips entries whose sentence no longer matches a live question, without erroring.

## Not doing

Install prompt, onboarding, settings, fuzzy or typo-tolerant answer matching. Forgiving typos is a content decision for `QUESTION_FRAMEWORK.md`, not a UI one.

## Phase 1 · Question integrity · 28-12-2026

Confirmed 28-12-2026. Scope limited to the current quiz and its question data. Preserve the existing visual design and leave the separate prototype alone.

- Resolve all 32 distinct rendering and scoring flags from the audit. Render every blank in the quiz, review and saved history. Align each answer segment with its blank, including shuffled choices.
- Correct the flagged Dutch wording, keys, explanations and hints. Keep four distinct, unambiguous options. Leave unrelated questions and the proposed motion metadata migration out of scope.
- Keep prior saved mistakes replayable after sentence corrections. Use current answers and explanations for corrected questions. Preserve unrelated history and practice data.
- Validate the full bank and test scoring, wrong feedback, review, immediate replay and saved replay in an isolated browser. Include mixed typed questions, old history and mobile widths.

## Phase 2 · Editorial corrections · 28-12-2026

Confirmed 28-12-2026. Change only the 36 Edit and 38 Repair questions from the phase 2 review. Keep the existing app, design, prototype and other questions unchanged.

- Give each question one defensible answer from four choices. Put the deciding clue in the prompt. Correct grammar and word order, align hints and explanations with the final choices, and preserve the intended verb.
- Retain earlier sentences for saved replay. Verify all 296 selections after shuffling, the 222 wrong choices and their feedback, review, immediate replay, saved history and mixed rounds. Check the full bank for structural regressions.

## Phase 3 · Los en vast and Van twee kanten in the live app

Confirmed 28-12-2026. Bring the full prototype design into the existing app at its current address. Preserve mixed and themed practice, typed answers, the practice log, saved mistakes, old sentence matches, review, retries and offline support. Keep the standalone studies and local notes out of the release.

- Use the exact 167 reviewed references across 20 verbs. Check the corrected sentences and keys. Animate 125 participles, 36 split verbs and five te constructions after selection. Keep the adjective in nemen:44 still. Mark fixed words and keep the sentence stationary. Support reduced motion and replay.
- Give all 501 wrong selections a checked Dutch contrast in feedback and review. Reuse short examples by meaning. Write missing examples and keep existing explanations. Use standard feedback outside this set.
- Test shuffled scoring, motion destinations, all contrasts, saved and immediate replay, mixed rounds, keyboard input, mobile widths and cache updates. Only push the reviewed app files and question changes to main after checks pass. Verify the Pages release.

## PWA branding · 28-12-2026

Confirmed 28-12-2026. Carry the Taalbits two-bar mark into the installed app, browser tabs and shared links. Use the existing lime bars on the app’s charcoal background. Use the Los en vast typography and lilac accent on the sharing image.

- Create an editable vector master, small browser favicons, an opaque Apple touch icon, standard and maskable Android icons, and a 1200 × 630 sharing image.
- Align both manifests, browser metadata, launch colors and offline cache URLs. Preserve the app identity, scope, start URL, saved data, quiz interface and question bank.
- Inspect small sizes and circular and rounded crops. Verify file dimensions, manifest references and offline loading. Publish only with Richard’s approval and check the public files afterwards.

## Remaining bank · proposed first batch · 29-12-2026

Confirmed 29-12-2026. Start with 97 questions whose motion fits the live renderer and whose three alternatives all match examples from the pilot. Review 18 questions with a single candidate per choice first. Select or rewrite the examples for the other 79 by meaning. Check every answer, hint, fixed word and contrast in context. Keep an item out of the round if its correct answer remains ambiguous.

Test all 388 selections, review, retries, history, reduced motion and small screens locally. Preserve existing lessons and typed practice. Keep the 27 two-blank prompts, typed contrasts and other remaining questions for separate work. Publish after testing as approved.

## Remaining bank · second batch · 29-12-2026

Confirmed 29-12-2026. Extend Los en vast and Van twee kanten to the 346 outstanding motion drafts across 16 themes. The audit found 214 participles, 108 split forms and 24 te forms. Recheck the construction in each sentence. Correct Dutch, replace ambiguous choices or prompts, and keep earlier sentences available for saved replay. Match all 1,038 wrong choices to natural examples by meaning. Check hints, explanations and the exact positions of fixed words.

Test all 1,384 shuffled selections, feedback, review, retries, motion replay, history, reduced motion, narrow screens and offline use. Preserve existing lessons, typed practice and unrelated questions. Publish the tested changes to GitHub Pages and verify the release on the public site.

## Remaining bank · joined infinitives · batch 1a

Confirmed 29-12-2026. Extend Los en vast and Van twee kanten to the 157 audited group 1a questions across 14 themes. Animate the prefix and base verb into one joined word without moving the sentence. Keep the existing design, typed practice, 610 previous lessons and other questions intact.

Use Anthropic Sonnet 5.5 through first-party Claude Code for draft Dutch edits and 471 contrasts. Supply only the selected public question IDs, sentences, options, keys and editorial rubric in small batches. Disable tools and repository access. Review every draft locally for meaning, separability, natural Dutch, one defensible answer, hints and explanations. Preserve earlier sentences for saved replay.

Test all 628 selections, all contrasts, scoring, review, retry, saved replay, motion and reduced motion, narrow screens and offline use. Publish only tested changes to GitHub Pages and verify the live release.

## Remaining bank · te, fragments and stress · 21 questions

Approved for local implementation. Move *te* into all four answers on the 17 audited separable-verb prompts. Use the existing *te* animation. Correct the wording, options, hints and feedback flagged in the audit so each prompt has one defensible answer.

Complete the three fragments in halen:46, halen:54 and halen:76. Reveal each answer with the joined animation. Mark halen:54 as a present-tense finite verb. Give komen:134 a whole-word reveal without animation and explain the stress contrast between *voorkómen* and *vóórkomen*.

Preserve the exact earlier prompt text for saved replay. Keep the saved choice visible in review and provide fitting feedback when its form or option has changed. Local Chrome checks passed for all 84 selections and 63 current wrong-choice examples, plus review, retries, saved replay, motion replay, reduced motion, narrow screens and offline use. Publish the verified batch to GitHub Pages as approved.
