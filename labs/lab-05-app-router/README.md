# Lab 05 — Build the Application Shell

**Lesson:** 05 · **Goal:** the App Router shell — layouts, a dynamic route, loading/not-found — plus the typed routing logic it relies on.

> The App Router **file conventions** (`layout.tsx`, `page.tsx`, `loading.tsx`, `not-found.tsx`, `[id]/page.tsx`)
> need a running Next.js app — build and investigate those in your `forge-frontend` (see the LMS section below).
> This folder autogrades the **typed routing logic** the shell depends on.

## What you do
In [`src/routes.ts`](src/routes.ts), implement:

- `parseOrderParams({ id })` — validate a dynamic `[id]` param: trim it; return `{ id }` if non-empty, else `null`.
- `isActive(item, pathname)` — the nav "active link" rule: Dashboard (`/`) is active only on exactly `/`; any other item is active when the pathname equals its href **or** is nested under it (`/orders/o-1` activates `/orders`), but not on a non-boundary prefix like `/orders-archive`.

```bash
npx vitest run labs/lab-05-app-router
npm run check
```

## Definition of done
- All tests pass; `npm run check` clean. Edit `src/`, run the tests, submit.

## Take to the LMS notebook
Build the route tree (root + nested `orders` layout, `[id]` detail with typed `params`, `loading.tsx`,
`not-found.tsx`), navigate with `<Link>`, trigger the 404 and loading state, and note what the shared layout
preserved across navigation.
