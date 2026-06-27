# SWEXP Module 05 — Frontend Engineering with React & Next.js · Starter Workspace

This repo is your **work-along workspace** for Module 05. The lessons live in the LMS; here you do the
labs and the capstone: open an exercise, read its `README.md`, implement the `// TODO`s in its `src/`,
run the tests, and submit.

> **The tests are the spec.** Each exercise's `tests/` describes exactly what your code must do — make
> them pass without weakening the types (no `any`, no `as`, no `@ts-ignore`). No answer keys are shipped.

The harness is **Vitest + jsdom + Testing Library**, so your React components and hooks run and are asserted
against the real DOM. Pure logic (reducers, validators, guards, selectors, hook decision functions) is unit
tested directly; components and hooks via `@testing-library/react` (`render`, `screen`, `renderHook`,
`userEvent`); and prop/type contracts via `*.test-d.ts` (`expectTypeOf`).

## Quick start

```bash
npm install            # one time (already done in your LMS code-server workspace)
npm test               # run every exercise's behaviour tests
npm run test:types     # add the type-level checks (expectTypeOf)
npm run check          # strict type-check — "the compiler is your first reviewer"
npm run grade          # your score + per-exercise breakdown (what CI reports)
```

Run a single exercise while you work on it:

```bash
npx vitest run labs/lab-02-state      # or any folder below
npx vitest watch labs/lab-02-state    # re-run on save
```

## Exercises

| Exercise | Folder | You implement |
| --- | --- | --- |
| Lab 00 — Setup & first typed component | `labs/lab-00-setup` | `Badge` with a typed `tone` union |
| Lab 01 — Componentize the legacy UI | `labs/lab-01-components` | `toneFor`, `OrderCard`, `OrderList` (data-driven, stable keys) |
| Lab 02 — Interactive state | `labs/lab-02-state` | exhaustive `reducer` + derived `visibleOrders` |
| Lab 03 — Effects & custom hooks | `labs/lab-03-effects` | `debounceReducer` + `useDebouncedValue` |
| Lab 04 — Stop prop drilling | `labs/lab-04-global-state` | `ThemeProvider` + guarded `useTheme` |
| Lab 05 — App Router shell | `labs/lab-05-app-router` | typed route params + nav-active model |
| Lab 06 — Server/client boundary | `labs/lab-06-server-client` | `renderLocation` decision + `StatusFilter` leaf |
| Lab 07 — Typed, validated data layer | `labs/lab-07-data` | `isOrder` guard + `getOrders` boundary fetch |
| Lab 08 — Design system | `labs/lab-08-design-system` | tokens + `Button` primitive (forwards native props) |
| Lab 09 — Production forms | `labs/lab-09-forms` | `validate` + `submitReducer` + accessible form |
| Lab 10 — Responsive | `labs/lab-10-responsive` | `matches` decision + `useMediaQuery` |
| Lab 11 — Accessibility | `labs/lab-11-a11y` | `nextFocusIndex` + accessible `IconButton` |
| Lab 12 — Performance | `labs/lab-12-performance` | `selectVisibleSorted` + `useVisibleSorted` memo |
| Capstone — Ship the Forge frontend | `assignments/capstone` | integrate it all into one strict module |

Each folder is self-contained: a `README.md` (the brief), `src/` (starter code with `// TODO`s), and
`tests/` (the spec). Reference cheatsheets are in [`resources/`](resources/).

### What's autograded here vs. submitted to the LMS

Module 05 ships a real React/Next.js product. The parts that need a running Next.js server, the browser,
or a human eye — App Router file conventions, the rendered layout/responsive passes, the manual keyboard
and screen-reader walkthrough, the Lighthouse/Profiler measurements — are **investigated in your app and
written up in the LMS engineering notebook** (use the templates in `assignments/`). This repo autogrades the
**testable core** each lesson extracts: the pure logic, the typed components/hooks, and the prop contracts.
Each lab's `README.md` says which deliverables go to the notebook.

## How grading & submission work

- Every exercise contributes tests — behaviour (`*.test.ts` / `*.test.tsx`) and, for the typed-contract
  labs, type-level assertions (`*.test-d.ts`). `npm run grade` reports a per-exercise score plus a strict
  type-check gate.
- **Submit** by committing your changes and pushing (or opening a pull request). The **Autograde** GitHub
  Action runs the same grader, posts your score to the run summary, and comments it on any PR.
- You're done when the score is **100%** and the type-check is clean.

## The rules of this module

- **UI = f(state)** — render from state; never reach into the DOM imperatively.
- The compiler is your first reviewer — a claim that doesn't type-check isn't true.
- Make illegal states **unrepresentable** — discriminated unions over boolean soup.
- **Semantic HTML first, ARIA to fill the gaps.** `any` is never the fix; neither is `as` at a boundary —
  use a type guard.
