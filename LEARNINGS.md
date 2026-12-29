# Learnings

> Append-only failure log. When something fails, a fix doesn't work, or an assumption proves wrong, add an entry. Read this before related work. Promote durable, reusable lessons to a `memory/` file and link it.

Entry format:

```
## YYYY-MM-DD — short title
- **What failed:** …
- **Why:** …
- **Rule going forward:** …
- **Promoted to memory:** [[memory-slug]]  (only if durable)
```

---

## 2026-07-02 — Hint popover inflated mobile quiz footer
- **What failed:** The PWA polish pass rendered the open hint panel inside the fixed quiz footer. On mobile-sized quiz screens this made the footer jump from a compact control bar into a large content panel, which threw off vertical spacing.
- **Why:** Contextual learning content was coupled to the persistent navigation/footer controls, so opening a hint changed the layout role and height of the footer.
- **Rule going forward:** Keep explanatory quiz content inside the scrollable quiz body; keep the footer limited to persistent controls.
- **Promoted to memory:** No

## 2026-08-20 — `hidden` attribute lost to `display:flex`
- **What failed:** The offline banner rendered on every screen while the browser was online. `offlineBar()` sets the `hidden` attribute, but `.offline-bar{display:flex}` overrides the UA's `[hidden]{display:none}`, so the element stayed visible.
- **Why:** Any explicit `display` on a selector beats the user-agent rule for `[hidden]`, which is easy to miss because the markup looks correct.
- **Rule going forward:** When a component's CSS sets `display`, pair it with an explicit `.thing[hidden]{display:none}` rule, or toggle a class instead of the attribute.
- **Promoted to memory:** No

## 2026-08-20 — Verb prefix in the fill-in field could not be derived
- **What failed:** The C3 fill-in deck showed the governing verb before the input (mockup: "wachten"). The regex took the word before the blank, so "Ik wacht al een uur ___ de bus" rendered "uur".
- **Why:** `preposities.json` stores only `sentence`, `answer`, `acceptedAnswers`, `explanation` and `hint`. The verb that governs the preposition is not a field, and it is not reliably adjacent to the gap.
- **Rule going forward:** Don't design UI that displays a value the data model doesn't carry. Either add the field to the schema in `QUESTION_FRAMEWORK.md` first, or drop the element.
- **Promoted to memory:** No

## 2026-08-20 — Forcing --app-height from JS broke the installed PWA
- **What failed:** Two device-only bugs after the C3 rebuild. In the installed iOS PWA a band of dead space sat below the content; with the keyboard open on a fill-in question, the sentence was pushed off the top of the screen and only the input and button were visible.
- **Why:** One cause. `setAppHeight()` pinned `--app-height` to `visualViewport.height` on every resize, overriding the CSS `100dvh` fallback with a value iOS reports before the standalone chrome settles — hence the gap. Separately, `.quiz` used `position:fixed;inset:0`, which pins to the *layout* viewport; that viewport does not shrink for the keyboard on iOS, so Safari scrolled the focused input into view and carried the question off-screen.
- **Rule going forward:** Let CSS `dvh`/`svh` own the height in the normal case and only override from JS while the keyboard is actually open (`window.innerHeight - visualViewport.height > 150`). Fixed containers must follow the visual viewport (`top: var(--vv-top)` from `visualViewport.offsetTop`, `height: var(--app-height)`), never `inset: 0`. Zero out `--safe-bottom` while the keyboard is open, since it already covers the home indicator.
- **Promoted to memory:** No

> Neither bug is reproducible in a desktop browser at a phone-sized viewport. Test viewport
> and keyboard behaviour on a real installed PWA before calling this kind of work done.

## 2026-08-27 — Keyboard hid the question on the fill-in screen
- **What failed:** On a phone, focusing the preposition field pushed the sentence out of view entirely. The `visualViewport` handling in `setAppHeight()` was already correct, so the layout looked right in Chrome emulation at a squeezed viewport height.
- **Why:** Two causes. (1) `interactive-widget=resizes-content` is Chromium-only; iOS Safari instead scrolls the *document* to reveal the focused input, which carries the `position:fixed` `.quiz` off the top of the visual viewport, and nothing ever reset `window.scrollY`. (2) Even when positioning was right, `.quiz-body` kept its full 32px padding and 26px `.q-text` size, so on a ~330px visual viewport the sentence had no room.
- **Rule going forward:** Any fixed full-height screen with a text input needs both halves: pin the document (`window.scrollTo(0,0)` while `kb-open`) *and* a `.kb-open` compression pass that gives back padding and type size. Testing by shrinking the viewport in a desktop browser only exercises the Chromium path and will not reproduce the iOS failure.
- **Promoted to memory:** No

## 2026-12-28 — Multiple blanks, duplicate choices and saved review
- The original renderer replaced only the first blank. Four questions also allowed the same answer text to score both ways because the quiz checks the selected index.
- Check every option against the number of blanks and require four distinct labels with feedback for each wrong index. Use the same sentence renderer for quiz and review.
- Saved mistakes use sentence text as their lookup key. When editing a prompt, retain its earlier text in previousSentences so old entries can resolve to the current question.

## 2026-12-28 — Repeated words in motion prompts
- Matching companion words by text alone picked up extra occurrences of “voor” and “op” in komen:17 and komen:50.
- Store and verify the character position with the word. Recheck the position whenever a sentence changes.

## 2026-12-29 — Joined infinitives and punctuation
- A short joined answer such as “inhalen” inherited the long gap’s minimum width. That left a visible space before the full stop even though the text and motion tests passed.
- Let the hidden answer reserve its natural width for joined forms. Inspect punctuation after the reveal and check the gap position before and after the animation.

## 2026-12-29 — Feedback for a whole-word answer
- The first feedback check caught an example that highlighted *door te komen* for the choice *doorkomen* on komen:134.
- Use the exact current choice in the highlighted contrast for this batch. Check older spellings separately in saved review.
