# Lab 06 — Choose the Rendering Boundary

**Lesson:** 06 · **Goal:** move data fetching to a server component and push `'use client'` down to just the interactive leaf.

## Goal
Redraw an over-client-ified page so the server does the data work and only the interactive filter is a client component — and reason about what leaves the bundle.

## Setup
```bash
cd /tmp/swexp-fe
cat > before.tsx <<'TSX'
'use client';   // SMELL: the whole page is a client component
import { useState } from 'react';
// data fetching + interactivity all on the client → big bundle, no server data access
export function OrdersPage() {
  const [filter, setFilter] = useState('all');
  // imagine: fetch happens in a useEffect here, data logic shipped to the browser
  return (
    <main>
      <select value={filter} onChange={e => setFilter(e.target.value)}><option>all</option></select>
      {/* list rendered from client-fetched data */}
    </main>
  );
}
TSX
echo "Split into a server page + a small client filter; type-check."
```

## Tasks
1. **Server page (default).** Make `OrdersPage` a server component (no `'use client'`) that `await`s the data and renders the list. Server components can be `async` and read data directly.
2. **Client leaf.** Extract only the interactive `<StatusFilter>` into its own `'use client'` file with the `useState`.
3. **Pass data as serializable props** from the server page to the client leaf (and/or render the list on the server, passing the filter state down).
4. **Decision table.** For each piece (page, data fetch, filter, list), record server vs client and why (data access / interactivity / browser API).
5. **Prove the boundary.** Show that using `useState` in a server component is wrong (a client-only hook), and that the data logic now stays off the client.

## Deliverable
The server page + minimal client leaf; the serializable-props hand-off; the server-vs-client decision table; evidence a client-only hook doesn't belong in a server component; and a note on what left the client bundle.

## Cleanup
```bash
rm -f /tmp/swexp-fe/before.tsx
```

## Check
`../solutions/lab-06-solution.md`.
