# Lab 05 — Build the Application Shell

**Lesson:** 05 · **Goal:** lay out the Forge route tree with the App Router — layouts, a dynamic route, and loading/not-found states.

## Goal
Give Forge real URLs and shared chrome using App Router file conventions, with typed route components.

## Setup — in your `forge-frontend` app
Create this structure under `app/`:
```
app/
├── layout.tsx            # root: <html>/<body>, shared <Nav/>, children
├── page.tsx              # /  (dashboard)
├── orders/
│   ├── layout.tsx        # /orders/*  section chrome
│   ├── page.tsx          # /orders   (list)
│   ├── loading.tsx       # loading UI for the orders segment
│   └── [id]/
│       └── page.tsx      # /orders/:id  (detail; typed params)
├── settings/
│   └── page.tsx          # /settings
└── not-found.tsx         # 404
```
Type-check route components in the sandbox first if you like:
```bash
cd /tmp/swexp-fe
```

## Tasks
1. **Root layout** renders `<html lang="en"><body>` with a shared `<Nav>` and `{children}`.
2. **Nested `orders` layout** adds section chrome (e.g. a sub-nav) around its children, persisting across `/orders` and `/orders/[id]`.
3. **Dynamic detail route** types its params: `function OrderPage({ params }: { params: { id: string } })`.
4. **Loading + not-found:** add `orders/loading.tsx` and a root `not-found.tsx`. Trigger the 404 (`notFound()` or an unknown route) and the loading state (slow data) to see them.
5. **Navigate with `<Link>`** between pages and confirm the shared layouts persist (no full reload).

## Deliverable
The route tree (file listing); the root + nested layout components; the dynamic detail route with typed `params`; the loading/not-found files; and a note on what the shared layout preserved across navigation.

## Cleanup
Keep the routes — you'll build on them. (Sandbox files: `rm -f /tmp/swexp-fe/*.tsx`.)

## Check
`../solutions/lab-05-solution.md`.
