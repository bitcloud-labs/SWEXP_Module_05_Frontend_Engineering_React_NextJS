# Lesson 06 — Choose the Rendering Boundary

> **Role:** Frontend Engineer · **Competency:** Server vs Client Components · **Track:** NEXT · **Est. time:** 4 hours

---

## 🎫 Engineering Ticket

```
TICKET:      NEXT-3010
TITLE:       Everything ships as a client bundle; decide what runs where
PRIORITY:    P1
TYPE:        Architecture / Performance
DESCRIPTION: The Forge app marks nearly everything 'use client', shipping data
             logic and secrets-adjacent code to the browser and bloating the
             bundle. Establish the server/client boundary: render on the server by
             default, opt into client components only where interactivity requires
             it, and pass data across the boundary correctly.

ACCEPTANCE CRITERIA:
  - Components are server components by default; 'use client' is deliberate
  - Server-only work (data access, secrets) stays on the server
  - The client boundary is drawn as low in the tree as possible
  - Data crosses the boundary as serializable props
```

## 🏢 Business Context

In the App Router, components render on the **server by default** — they produce HTML, ship zero JavaScript for themselves, and can access server resources directly. Marking a component `'use client'` opts it (and its imports) into the browser bundle so it can be interactive. Treating everything as a client component throws away the server's advantages: smaller bundles, faster first paint, data fetching without round-trips, and keeping secrets off the client. Drawing the boundary well is one of the highest-leverage performance and architecture decisions you'll make.

## 🎯 Learning Objectives

- Explain server components vs client components and what each can do
- Use `'use client'` deliberately, pushing the boundary as low as possible
- Keep server-only concerns (data access, secrets) on the server
- Pass data across the boundary as serializable props

## 📚 Technical Deep Dive

**Server components (the default).** They run on the server, can be `async`, can read data/files/secrets directly, and ship **no JavaScript** for themselves:

```tsx
// app/orders/page.tsx — a server component
export default async function OrdersPage() {
  const orders = await db.orders.findMany();   // direct server data access
  return <OrderList orders={orders} />;
}
```
They **cannot** use state, effects, or browser APIs (`useState`, `useEffect`, `onClick`, `window`).

**Client components** opt in with the directive at the top of the file:

```tsx
'use client';
import { useState } from 'react';
export function StatusFilter() {
  const [filter, setFilter] = useState('all');   // interactivity → must be client
  return /* … */;
}
```
`'use client'` marks a boundary: that component and everything it imports go to the browser.

**Draw the boundary low.** Keep pages and data-heavy pieces as server components; make only the interactive leaves client components. A common pattern: a server component fetches data and renders a small client component for the interactive bit, passing data as props.

**Crossing the boundary.** Props passed from a server component to a client component must be **serializable** (no functions, classes, Dates-as-Dates depend on setup). Server components can pass other server components as `children` to a client component, keeping more of the tree on the server.

**What goes where:**
| Concern | Server | Client |
|---------|:------:|:------:|
| data/DB/file access, secrets | ✅ | ❌ |
| `async`/await in the component | ✅ | ❌ |
| `useState`/`useEffect`/event handlers | ❌ | ✅ |
| `window`/`document`/browser APIs | ❌ | ✅ |
| ships JS to the browser | no | yes |

### Common gotchas
- Slapping `'use client'` on a page to fix one error, dragging the whole subtree into the bundle.
- Using `useState`/`onClick` in a server component (error: it's not a client component).
- Passing a non-serializable prop (a function/class instance) across the boundary.
- Importing server-only code (a DB client, a secret) into a client component.

## 🧪 Hands-on Labs

Work through **`labs/lab-06-server-client.md`**. You'll take an over-client-ified Forge page, move data fetching to a server component, and push `'use client'` down to just the interactive filter — passing data across as serializable props. The lab includes a "which-runs-where" decision exercise verified by the type/error behavior (e.g. a server component using `useState` is rejected).

## 🔍 Engineering Investigation

For each component, decide server vs client and justify it from the table above. After moving the boundary down, reason about what left the client bundle (the data logic and its imports). Record one case where `'use client'` was unnecessary and removing it kept code on the server.

## 🤖 AI Engineering Exercise

Ask an AI to "make this Next.js page interactive." **Verify** it doesn't make the whole page a client component, keeps data access on the server, and only marks the interactive leaf `'use client'`. **Log** where the AI over-used `'use client'` and how you redrew the boundary.

## 📝 Assignment

Submit: the page with data fetching on the server and a minimal client leaf, a server-vs-client decision table for each component with justification, evidence that a client-only API misused in a server component is rejected, and a note on what left the client bundle.

## 🚀 Stretch Goal

Use the "pass a server component as `children` to a client component" pattern to keep a data-rendered section on the server inside an interactive client wrapper. Explain why that's better than making the section a client component.

## ✅ Definition of Done

- [ ] Server components by default; `'use client'` only where needed
- [ ] Server-only concerns stay on the server
- [ ] Client boundary pushed as low as possible
- [ ] Data crosses the boundary as serializable props
- [ ] Component types/usage are correct for their environment

## 🪞 Reflection

What surprised you about how much can stay on the server? How will the server/client decision change the way you architect a feature from the start?
