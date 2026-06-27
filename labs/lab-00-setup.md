# Lab 00 — Toolchain & Your First Typed Component

**Lesson:** 00 · **Goal:** a running Next.js + TypeScript app and a typed component whose contract the compiler enforces.

## Goal
Stand up the project, render a typed component, and confirm the compiler catches a wrong prop before the browser does.

## Setup — the real app
```bash
# Scaffold the Forge frontend (answer: TypeScript yes, App Router yes)
npx create-next-app@latest forge-frontend --typescript --app --eslint
cd forge-frontend
npm run dev        # open http://localhost:3000
```

## Setup — a fast type-check sandbox (used by later labs)
You don't need the whole Next.js build to type-check components. Set up a tiny sandbox once and reuse it:
```bash
mkdir -p /tmp/swexp-fe && cd /tmp/swexp-fe
npm init -y >/dev/null
npm i -D typescript @types/react @types/react-dom react react-dom
cat > tsconfig.json <<'JSON'
{ "compilerOptions": {
    "target": "ES2022", "module": "ESNext", "moduleResolution": "bundler",
    "jsx": "react-jsx", "strict": true, "noEmit": true, "skipLibCheck": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"] },
  "include": ["*.tsx", "*.ts"] }
JSON
cat > Badge.tsx <<'TSX'
interface BadgeProps { label: string; tone: 'info' | 'success' | 'danger'; }
export function Badge({ label, tone }: BadgeProps) {
  return <span className={`badge badge-${tone}`}>{label}</span>;
}
export function Demo() { return <Badge label="Paid" tone="success" />; }   // ok
TSX
echo "Type-check (should pass):"
tsc --noEmit
```

## Tasks
1. **Run the app.** Confirm `npm run dev` serves the default page, then replace the home page with a `<Badge label="Paid" tone="success" />` you author.
2. **Confirm a clean type-check** in the sandbox: `tsc --noEmit` exits 0.
3. **Break the contract on purpose.** Add to `Badge.tsx` and re-check:
   ```tsx
   export function Bad() { return <Badge label="x" tone="purple" />; }   // invalid tone
   ```
   Record the diagnostic (`TS2322` — `'purple'` not assignable to the `tone` union). The compiler caught the bug before render.
4. **Fix it** (use a valid tone) and confirm a clean check.
5. **Declarative vs imperative:** in your notebook, contrast rendering `<Badge>` with how you'd have set this text via `document.querySelector` in Module 03.

## Deliverable
`node --version`; the running-app confirmation; the clean type-check; the `TS2322` from the wrong-`tone` test; the clean check after the fix; and a 5–8 sentence "declarative components vs imperative DOM" explainer.

## Cleanup
```bash
rm -rf /tmp/swexp-fe       # keep forge-frontend; you'll build on it
```

## Check
`../solutions/lab-00-solution.md`.
