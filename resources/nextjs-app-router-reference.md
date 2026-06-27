# Next.js App Router Reference

## File conventions (folders = route segments)
```
app/
├── layout.tsx     # wraps children; persists across navigation; root renders <html>/<body>
├── page.tsx       # the route's content
├── loading.tsx    # loading UI for the segment (Suspense)
├── error.tsx      # error boundary (CLIENT component)
├── not-found.tsx  # 404 UI
└── [id]/page.tsx  # dynamic segment → params.id
```

## Layouts vs pages vs templates
- **layout** — shared chrome; persists (state survives) across child navigation.
- **page** — the unique content of a route.
- **template** — like a layout but re-mounts on each navigation.

## Root layout
```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Nav />{children}</body></html>;
}
```

## Dynamic segments
```tsx
export default function OrderPage({ params }: { params: { id: string } }) {
  return <OrderDetail id={params.id} />;
}
```

## Navigation
```tsx
import Link from 'next/link';
<Link href="/orders">Orders</Link>          // client-side transition, no full reload
// programmatic: useRouter(), usePathname()
```

## Loading & errors for free
Add `loading.tsx` (shown while a segment loads) and `error.tsx` (catches errors in the segment). Nested layouts compose, so chrome is shared without re-rendering.

## Gotchas
- Root layout must render `<html>`/`<body>`.
- `error.tsx` is a client component.
- Don't cram everything into one route — use nested segments/layouts.
