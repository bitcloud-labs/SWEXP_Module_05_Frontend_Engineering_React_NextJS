# Lesson NN Submission — [Your Name]

**Ticket:** [e.g. STATE-2010] · **Date:** [date] · **Lesson:** [title]

## 1. Goal / Definition of Done
What the ticket asked; the acceptance criteria you met.

## 2. What I built
The components/hooks/routes/data layer/styles, and *why this shape*. Note key decisions: where state lives, the server/client boundary, what became a primitive, how data is validated, how accessibility/performance were handled.

```tsx
// the key component(s) / logic
```

## 3. Evidence
- **Type-check:** `tsc --noEmit` result; contract errors expected and confirmed (illegal variant / missing prop / wrong param / client-only API in a server component).
- **Tests:** Node output for extracted pure logic (reducer / validator / hook helper / focus-trap / selector).
- **Measurements (where relevant):** a11y audit before/after; performance baseline → change → result; no-overflow across widths.

## 4. Fix at the cause
What you changed and why it addresses the cause — no `any`, no silenced errors, no workarounds.

## 5. AI-usage log
| Asked | AI suggested | Verified (type-check/test/measure) | Outcome |
|-------|-------------|-------------------------------------|---------|
| | | | accepted / corrected because… |

## 6. Reflection
What this taught you; where a quality bar caught something; what you'd architect differently.

---
**Checklist:** [ ] UI = f(state) · [ ] contracts type-check · [ ] illegal states unrepresentable · [ ] semantic HTML / a11y · [ ] measured where it matters · [ ] AI output verified · [ ] commits clean
