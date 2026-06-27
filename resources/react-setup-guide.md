# React + Next.js Setup Guide

## Scaffold the app
```bash
npx create-next-app@latest forge-frontend --typescript --app --eslint
cd forge-frontend
npm run dev        # http://localhost:3000
```
`--app` selects the App Router (the modern routing model used all module); `--typescript` wires up TS.

## A fast type-check sandbox
You don't need the whole Next.js build to type-check components. Reuse this for the labs:
```bash
mkdir -p /tmp/swexp-fe && cd /tmp/swexp-fe
npm init -y
npm i -D typescript @types/react @types/react-dom react react-dom
```
```jsonc
// tsconfig.json
{ "compilerOptions": {
    "target": "ES2022", "module": "ESNext", "moduleResolution": "bundler",
    "jsx": "react-jsx", "strict": true, "noEmit": true, "skipLibCheck": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"] },
  "include": ["*.tsx", "*.ts"] }
```
```bash
tsc --noEmit        # type-check; exit 0 = clean
```

## Run vs type-check vs test
| Command | Does |
|---------|------|
| `npm run dev` | runs the app (hot reload) |
| `npm run build` | production build (enforces server/client rules, etc.) |
| `tsc --noEmit` | type-checks components/modules; no output |
| `node file.mjs` | runs extracted pure logic (reducers, validators, hooks' helpers) |

## Project shape (App Router)
```
app/            # routes (folders = segments; layout.tsx, page.tsx, …)
components/     # reusable components + design-system primitives
lib/            # data layer, utilities (typed)
```

## Gotchas
- `tsc file.ts` ignores `tsconfig.json` — run `tsc --noEmit` (no file) or `-p`.
- JSX attributes differ from HTML: `className`, `htmlFor`.
- Keep TypeScript strict (your Module 04 standard) — it's what keeps a growing UI sane.
