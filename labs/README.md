# Labs — Frontend Engineering with React & Next.js

Hands-on labs for each lesson. The product you build is the Forge frontend, carried through from lesson to lesson. Two kinds of verification run through every lab:

- **The compiler is a test harness.** Components are real TypeScript (`.tsx`) type-checked with `tsc` against real React types — wrong props, illegal variants, and client-only APIs in server components are compile errors. Set up the React types once (lab-00) and reuse them.
- **Pure logic is unit-tested in Node.** Reducers, validators, custom-hook helpers, focus-trap math, and memoized selectors are extracted so you can run them with `node` and assert their behavior — the same evidence-first discipline as Modules 03–04.

For the parts that are inherently a running app (routing, the server/client boundary, responsive layout, the a11y/performance passes), you build and **investigate** in the dev server and the browser/DevTools, exactly as a frontend engineer would.

## How to use a lab
1. Read the matching `Lesson_NN.md` first.
2. Run the **Setup** (a generator writes files under `/tmp/swexp-*` or your app).
3. Work the **Tasks**, type-checking with `tsc --noEmit` and running the Node tests as you go.
4. Produce the **Deliverable** for your engineering notebook (include compiler output / test results / measurements).
5. Check your reasoning against `solutions/lab-NN-solution.md`.

## Ground rules
- **TypeScript everywhere.** Every component and module is typed (your Module 04 standard). No `any` escape hatches.
- **Evidence, not assertion.** Paste real `tsc` output, Node test results, audit numbers, or before/after measurements.
- **UI = f(state).** Update state, never the DOM directly (refs are the sanctioned exception, used sparingly).
- **`tsc --noEmit`** type-checks without emitting; `node file.mjs` runs extracted logic. Note `tsc file.ts` ignores `tsconfig.json` — use `-p` or no file argument.

## Prerequisites
- **Node.js** (`node --version`) and **npm**.
- **TypeScript** + **React types** (installed in lab-00: `npm i -D typescript @types/react @types/react-dom react react-dom`).
- A TypeScript-aware editor for inline diagnostics; a modern browser with DevTools.

## Lab index
| # | Lab | Focus |
|---|-----|-------|
| 0 | `lab-00-setup.md` | Next.js + TS toolchain; first typed component |
| 1 | `lab-01-components.md` | componentize the legacy UI; typed props + keys |
| 2 | `lab-02-state.md` | interactivity with `useState`/`useReducer` |
| 3 | `lab-03-effects.md` | effects, cleanup, custom hooks |
| 4 | `lab-04-global-state.md` | stop prop drilling with typed Context |
| 5 | `lab-05-app-router.md` | App Router shell: layouts, dynamic routes |
| 6 | `lab-06-server-client.md` | the server/client boundary |
| 7 | `lab-07-data.md` | typed, validated data layer |
| 8 | `lab-08-design-system.md` | tokens + typed primitive components |
| 9 | `lab-09-forms.md` | production forms: validation + states |
| 10 | `lab-10-responsive.md` | mobile-first fluid layout + `useMediaQuery` |
| 11 | `lab-11-a11y.md` | accessibility: semantics, keyboard, focus |
| 12 | `lab-12-performance.md` | measure-first performance |

The Lesson 13 capstone reuses these to ship the full Forge frontend.
