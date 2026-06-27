# Lesson 07 — Connect to Real Data

> **Role:** Frontend Engineer · **Competency:** Data Architecture · **Track:** NEXT · **Est. time:** 4 hours

---

## 🎫 Engineering Ticket

```
TICKET:      NEXT-3020
TITLE:       Forge runs on mock data; connect it to the real API safely
PRIORITY:    P1
TYPE:        Architecture
DESCRIPTION: Replace the dashboard's hardcoded data with real fetching: load on
             the server, model loading and error states, validate responses at
             the boundary, cache deliberately, and mutate with revalidation. The
             data layer must be typed and the UI must handle every state.

ACCEPTANCE CRITERIA:
  - Data is fetched in server components (or a typed data layer) by default
  - Loading and error states are handled (Suspense / error boundaries)
  - Responses are validated at the boundary (no blind trust)
  - Mutations update the server and revalidate the affected data
```

## 🏢 Business Context

Data is where a frontend meets reality: it's slow, it fails, it changes, and it can't be trusted blindly (you proved this in Modules 03 and 05's predecessors). A production data architecture fetches in the right place, models the *real* states (loading, empty, error, success — not just the happy path), validates what comes back, caches to stay fast, and keeps the UI consistent after mutations. This is where the discriminated-union and type-guard skills from Module 04 pay off directly.

## 🎯 Learning Objectives

- Fetch data in server components and structure a typed data layer
- Model loading and error states with Suspense and error boundaries
- Validate responses at the boundary with type guards (no blind `as`)
- Mutate data and revalidate the affected cache

## 📚 Technical Deep Dive

**Fetch on the server by default.** Server components can `await` data directly — no client round-trip, no loading flash for the initial render:

```tsx
async function getOrders(): Promise<Order[]> {
  const res = await fetch('https://api.forge.dev/orders', { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`orders: HTTP ${res.status}`);
  const json: unknown = await res.json();
  if (!isOrderArray(json)) throw new Error('orders: invalid payload');  // validate, don't trust
  return json;                                                          // typed Order[] from here on
}
```
`isOrderArray` is a type guard (Module 04) — the boundary is the place to turn `unknown` into a trusted type.

**Loading and error states are first-class.** Use `loading.tsx`/`<Suspense>` for loading UI and `error.tsx`/error boundaries for failures, so every state has a real screen:

```tsx
<Suspense fallback={<OrdersSkeleton />}>
  <OrdersList />   {/* an async server component */}
</Suspense>
```

**Caching is a deliberate choice.** Next.js caches `fetch` by default; control it: `{ next: { revalidate: 60 } }` (time-based), `{ cache: 'no-store' }` (always fresh), or tag-based revalidation. Decide per request based on how fresh the data must be.

**Mutations + revalidation.** After changing data (a Server Action or route handler), revalidate the affected cache so the UI reflects the new truth:

```tsx
'use server';
export async function markPaid(id: string) {
  await db.orders.update(id, { status: 'paid' });
  revalidatePath('/orders');     // or revalidateTag(...)
}
```

**A typed data layer** keeps fetching/validation in one place (`lib/orders.ts`) that returns domain types — components consume typed data, never raw responses.

### Common gotchas
- `await res.json() as Order[]` — the unchecked assertion bug from Module 04; validate with a guard.
- Modeling only the happy path; forgetting loading/empty/error states.
- Fetching everything client-side and creating waterfalls/loading flashes the server could avoid.
- Mutating without revalidating → stale UI showing old data.

## 🧪 Hands-on Labs

Work through **`labs/lab-07-data.md`**. You'll build a typed data layer (`getOrders`/`getOrder`) that validates responses with type guards, render it from a server component with a Suspense loading state, and add a mutation that revalidates. The data-layer functions and guards are type-checked and their pure validation logic is unit-tested in Node (a malformed payload is rejected; `as` would not catch it).

## 🔍 Engineering Investigation

Enumerate every state the orders view can be in (loading, empty, error, success) and confirm each has a screen. Feed a malformed payload through your guard and show it's rejected before reaching the UI. Record the cache choice for each fetch and why.

## 🤖 AI Engineering Exercise

Ask an AI to "fetch and display orders in Next.js." **Verify** it fetches on the server, validates the response (no bare `as`), handles loading/error, and revalidates after mutations. **Log** where it trusted the payload or skipped a state, and your fix.

## 📝 Assignment

Submit: the typed data layer with boundary guards (and passing Node tests of the validation), the server-rendered view with loading/error states, a mutation with revalidation, evidence a bad payload is rejected, and your per-fetch caching rationale.

## 🚀 Stretch Goal

Add optimistic UI for the "mark paid" mutation (show the change immediately, reconcile on response) and explain how you'd roll back on failure.

## ✅ Definition of Done

- [ ] Data fetched server-side via a typed data layer
- [ ] Loading and error states handled with Suspense/boundaries
- [ ] Responses validated at the boundary with guards (no blind `as`)
- [ ] Mutations revalidate the affected data
- [ ] Data-layer types check; validation logic unit-tested

## 🪞 Reflection

Which non-happy-path state is easiest to forget, and what happens to users when you do? How did Module 04's guards change the way you cross the data boundary?
