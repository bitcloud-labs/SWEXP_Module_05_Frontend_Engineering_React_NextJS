# Lesson 05 — Build the Application Shell

> **Role:** Frontend Engineer · **Competency:** App Router · **Track:** NEXT · **Est. time:** 3–4 hours

---

## 🎫 Engineering Ticket

```
TICKET:      NEXT-3001
TITLE:       Forge is a single page; it needs real routes and a shared shell
PRIORITY:    P1
TYPE:        Architecture
DESCRIPTION: The product needs multiple pages (dashboard, orders, order detail,
             settings) with shared chrome (nav, header), real URLs, nested
             layouts, and proper loading/not-found states. Build the application
             shell with the Next.js App Router.

ACCEPTANCE CRITERIA:
  - Routes are defined via the App Router file conventions
  - A root layout provides shared chrome; nested layouts scope sections
  - Dynamic routes handle resource detail pages (e.g. /orders/[id])
  - loading and not-found states are handled with the file conventions
```

## 🏢 Business Context

A product is more than one screen. Users expect real URLs they can bookmark and share, a back button that works, shared navigation that doesn't reload, and graceful loading/empty/error states. The App Router gives you all of this through file conventions, so routing structure is visible in the file tree rather than buried in config. Getting the shell right early means every later feature drops into a coherent structure.

## 🎯 Learning Objectives

- Define routes with App Router file conventions (`app/` directory)
- Build a root layout and nested layouts for shared chrome
- Create dynamic route segments for resource detail pages
- Handle `loading`, `error`, and `not-found` states via conventions

## 📚 Technical Deep Dive

**File-system routing.** In the App Router, folders under `app/` are route segments and special files define behavior:

```
app/
├── layout.tsx          # root layout (shared chrome, <html>/<body>)
├── page.tsx            # /
├── orders/
│   ├── layout.tsx      # layout for /orders/*
│   ├── page.tsx        # /orders
│   ├── loading.tsx     # loading UI for the segment
│   └── [id]/
│       └── page.tsx    # /orders/:id  (dynamic segment)
├── not-found.tsx       # 404 UI
└── error.tsx           # error boundary UI (client component)
```

**Layouts wrap pages and persist across navigation.** The root layout renders shared chrome and `children`:

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><Nav />{children}</body>
    </html>
  );
}
```
Nested layouts compose: `/orders/[id]` is wrapped by `orders/layout` and the root layout. State in a layout survives navigation between its child pages.

**Dynamic segments** capture URL params:

```tsx
export default function OrderPage({ params }: { params: { id: string } }) {
  return <OrderDetail id={params.id} />;
}
```

**Special files** give you production states for free: `loading.tsx` (shown while a segment loads), `error.tsx` (an error boundary; a client component), `not-found.tsx` (404), and `template.tsx` (like a layout but re-mounts per navigation).

**Navigation** uses `<Link href="/orders">` for client-side transitions (no full reload) and the `useRouter`/`usePathname` hooks for programmatic needs.

### Common gotchas
- Confusing `layout` (persists, wraps children) with `page` (the route's content) and `template` (re-mounts).
- Forgetting the root layout must render `<html>` and `<body>`.
- Expecting `error.tsx` to work as a server component — error boundaries are client components.
- Putting everything in one giant route instead of using nested segments/layouts.

## 🧪 Hands-on Labs

Work through **`labs/lab-05-app-router.md`**. You'll lay out the Forge route tree (dashboard, `/orders`, `/orders/[id]`, `/settings`) with a root layout for shared chrome, a nested `orders` layout, and `loading`/`not-found` files. The layout/page components and the dynamic-segment `params` typing are type-checked against real React types.

## 🔍 Engineering Investigation

Map each Forge screen to a route segment and special file before writing code. After building, navigate between pages and confirm the shared layout persists (no reload) while page content swaps. Record how the file tree communicates the routing structure at a glance.

## 🤖 AI Engineering Exercise

Ask an AI to "set up Next.js routes for these pages." **Verify** it uses the App Router conventions correctly (layout vs page, dynamic `[id]`, loading/not-found) and types `params`. **Log** any mixed-up convention (e.g. a page where a layout belongs) and your correction.

## 📝 Assignment

Submit: the route tree (file structure), the root + nested layouts, a dynamic detail route with typed `params`, the loading/not-found files, and a note on how nested layouts share chrome without reloading.

## 🚀 Stretch Goal

Add a route group `(marketing)` or parallel/intercepting route for a modal detail view, and explain what the advanced convention buys you.

## ✅ Definition of Done

- [ ] Routes defined via App Router file conventions
- [ ] Root layout + at least one nested layout for shared chrome
- [ ] Dynamic detail route with typed `params`
- [ ] `loading` and `not-found` handled
- [ ] Layout/page components type-check clean

## 🪞 Reflection

How does file-system routing change how you reason about an app's structure versus config-based routing? Where will nested layouts save the most duplication in Forge?
