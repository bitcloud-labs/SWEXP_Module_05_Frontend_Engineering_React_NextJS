# Lab 00 — Toolchain & Your First Typed Component

**Lesson:** 00 · **Goal:** a typed component whose contract the compiler enforces — a wrong prop is a compile error, not a runtime surprise.

## What you do
In [`src/Badge.tsx`](src/Badge.tsx), implement `Badge` so it renders
`<span class="badge badge-<tone>">label</span>`. `tone` is the literal union `'info' | 'success' | 'danger'`,
so passing `tone="purple"` would not type-check (TS2322) — the compiler catches the bug before render.

```bash
npx vitest run labs/lab-00-setup
npm run test:types        # the tone-union contract
```

## Definition of done
- Behaviour tests pass; `*.test-d.ts` type contract holds; `npm run check` clean.
- Edit `src/`, run the tests, submit.

## Take to the LMS notebook
Scaffold the real app (`npx create-next-app@latest forge-frontend --typescript --app`), render your `<Badge>`
on the home page, break the contract on purpose (`tone="purple"`), and record the `TS2322`. Write the 5–8
sentence "declarative components vs imperative DOM (Module 03)" explainer.
