# Engineering Notebook — Template

Your professional record. One entry per lesson/lab. Evidence is the compiler output, the test results, and the measurements.

---

## [Date] — Lesson NN: [Title] (TICKET-ID)

### Ticket / goal
What was asked; the acceptance criteria / Definition of Done.

### What I built
The components/hooks/routes/data layer and the key decisions — where state lives, where the server/client boundary sits, what's a primitive, how the data is validated. *Why* this shape.

### Evidence
- **Type-check:** `tsc --noEmit` result; any contract errors I expected (illegal variant, missing prop, wrong param) and confirmed.
- **Tests:** Node results for extracted logic (reducer/validator/focus-trap/selector).
- **Measurements (where relevant):** a11y audit before/after; performance baseline → change → result.

### Fixes
What I changed and why it addresses the cause (not a workaround). No `any`; no silenced errors.

### AI usage log
- Asked: …
- AI suggested: …
- Verified: type-check / test / measurement said …
- Outcome: accepted / corrected because …

### Reflection
What this taught me; where a quality bar (a11y, perf, types) caught something; what I'd architect differently.

---

**Standards:** UI = f(state); components typed and contracts enforced; illegal states unrepresentable; semantic HTML first; measure before optimizing; **draft → verify → log** for AI.
