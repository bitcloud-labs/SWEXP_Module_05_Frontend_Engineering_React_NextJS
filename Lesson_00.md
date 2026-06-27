# Lesson 00 — Welcome to the Frontend Product Team

> **Role:** Frontend Engineer · **Competency:** Frontend Orientation · **Track:** FE · **Est. time:** 2–3 hours

---

## 🎫 Engineering Ticket

```
TICKET:      FE-1000
TITLE:       Onboard to the Project Forge frontend platform
PRIORITY:    P1 — blocks the production frontend build
TYPE:        Onboarding
ASSIGNEE:    You (Frontend Engineer, Product Team)
DESCRIPTION: Project Forge has been diagnosed (Module 03) and made type-safe
             (Module 04). Now the team is rebuilding it as a production frontend
             platform on React and Next.js. Set up the toolchain, understand the
             component model and why it replaces the old imperative DOM code, and
             stand up a running app you can build on for the rest of the module.

ACCEPTANCE CRITERIA:
  - Node, the editor, and a Next.js + TypeScript app are running locally
  - You can explain the component model vs the imperative DOM approach of Module 03
  - You can render a typed component and see it in the browser
  - You understand how this module's pieces fit a production release
  - Your engineering notebook has a dated first entry
```

## 🏢 Business Context

In Module 03 you moved the DOM by hand — `document.querySelector`, manual event wiring, imperative updates. That works for a page; it collapses under a product. React's component model lets you describe *what the UI should be* for a given state and have the framework keep the DOM in sync, so a large app stays maintainable. Next.js adds the production concerns on top: routing, rendering strategy, data, and performance. This module turns Forge from "a page that works" into "a frontend a team can ship and operate."

## 🎯 Learning Objectives

- Set up a Next.js + TypeScript project and run the dev server
- Explain the declarative component model versus imperative DOM manipulation
- Render a typed React component and trace it from source to screen
- Map the module's arc (components → state → Next.js → product surface → quality → release)

## 📚 Technical Deep Dive

**Declarative vs imperative.** In Module 03 you wrote *steps*: find the node, set its text, attach a listener. In React you write a *function of state*: given this data, the UI looks like this. When the data changes, you don't patch the DOM — you describe the new UI and React reconciles the difference.

```tsx
// declarative: UI = f(props)
function Greeting({ name }: { name: string }) {
  return <h1>Hi, {name}</h1>;
}
```

**JSX** is syntax for describing UI; it compiles to function calls. It's typed — pass the wrong prop and the compiler (your Module 04 reviewer) catches it before the browser does.

**Components compose.** A page is a tree of components, each owning a small, testable piece. This is the same "small pieces with clear contracts" discipline as typing a domain — applied to UI.

**Next.js** is the production framework around React: a file-system router, a choice of where each piece renders (server or client), data fetching, and build-time optimization. You'll meet each in turn.

**The toolchain.** `npx create-next-app@latest --typescript` scaffolds the project; `npm run dev` runs it; the editor + `tsc` give you typed feedback as you build.

### Common gotchas
- Reaching for `document.querySelector` inside a component — that's the imperative habit React replaces (there are escape hatches via refs, used sparingly, in Lesson 3).
- Thinking JSX is HTML — it's typed JavaScript; attributes are `className`, `htmlFor`, etc.
- Skipping TypeScript "to move faster" — the type safety from Module 04 is exactly what keeps a growing UI sane.

## 🧪 Hands-on Labs

Work through **`labs/lab-00-setup.md`**: scaffold a Next.js + TypeScript app, run the dev server, render a typed component, and deliberately pass a wrong prop to confirm the compiler catches it before the browser does.

## 🔍 Engineering Investigation

Render a component, then change the state/props it depends on and watch the UI update *without* you touching the DOM. Contrast this in your notebook with the imperative updates you wrote in Module 03 — what work did the framework take over?

## 🤖 AI Engineering Exercise

Ask an AI to "scaffold a React component for X." **Draft** it, then **verify**: does it type-check against real React types, and does it follow the component model (a function of props) or smuggle in imperative DOM code? **Log** what you kept and corrected. The loop all module: **draft → verify (type-check + render/test) → log.**

## 📝 Assignment

1. Stand up the app; paste `node --version` and the running dev-server confirmation.
2. Complete the lab; include the typed component and the compiler error from the wrong-prop test.
3. Write a 5–8 sentence explainer: "declarative components vs the imperative DOM, and why it matters for a product."
4. Commit your notebook.

## 🚀 Stretch Goal

Split your one component into two (a parent passing props to a child) and render a list of them with `.map`. Note how composition and keys work — you'll lean on both heavily from Lesson 1 on.

## ✅ Definition of Done

- [ ] Next.js + TypeScript app runs locally
- [ ] A typed component renders in the browser
- [ ] Wrong-prop test produces a compile error
- [ ] Declarative-vs-imperative explainer written
- [ ] Notebook committed

## 🪞 Reflection

What did React take off your hands compared to the manual DOM work of Module 03? Where do you expect the component model to help most as Forge grows?
