# Server vs Client Components Guide

## The default is the server
In the App Router, components render on the **server** unless you opt out. Server components ship **no JS** for themselves, can be `async`, and can read data/secrets directly.

```tsx
// server component (default)
export default async function OrdersPage() {
  const orders = await db.orders.findMany();   // direct data access
  return <OrderList orders={orders} />;
}
```

## Opt into the client deliberately
```tsx
'use client';
import { useState } from 'react';
export function StatusFilter() {
  const [filter, setFilter] = useState('all');   // interactivity → client
  return /* … */;
}
```
`'use client'` marks a boundary: that file and everything it imports go to the browser bundle.

## What goes where
| Concern | Server | Client |
|---------|:------:|:------:|
| data/DB/file/secret access | ✅ | ❌ |
| `async`/await in the component | ✅ | ❌ |
| `useState`/`useEffect`/event handlers | ❌ | ✅ |
| `window`/`document`/browser APIs | ❌ | ✅ |
| ships JS | no | yes |

## Draw the boundary LOW
Keep pages and data-heavy parts as server components; make only interactive leaves client components. Pattern: a server component fetches data and renders a small client component for the interactive bit.

## Crossing the boundary
Props from server → client must be **serializable** (no functions/class instances). A server component can be passed as `children` to a client component, keeping more of the tree on the server.

## Gotchas
- `'use client'` on a whole page to fix one error → drags the subtree into the bundle.
- `useState`/`onClick` in a server component (it's not a client component).
- Importing server-only code (DB client, secret) into a client component.
