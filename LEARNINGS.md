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
