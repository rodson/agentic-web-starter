---
name: 02-ui-design-system
description: Stage 2 of the fixed web app workflow. Lock semantic design tokens, typography/layout hierarchy, anti-AI-slop guardrails, and build one Reference Page covering desktop/mobile and Ready/Loading/Empty/Error states before scaling UI.
---

# Stage 2: Design System & Reference Page

## Trigger

Use after Stage 1 (`SPEC.md`) is approved and before building multiple pages or complex UI flows.

## Protocol

1. **Read design invariants**
   - Read `docs/DESIGN_SYSTEM.md` and `src/app/globals.css`.
   - Inspect installed primitives in `src/components/ui/` (this project uses `shadcn/ui` on `@base-ui/react`). Add missing primitives via `npx shadcn@latest add <component>` instead of hand-rolling controls.
2. **Define / refine semantic tokens**
   - Adjust CSS variables in `src/app/globals.css` only when the app's brand or domain warrants it.
   - Keep surfaces neutral (`background`, `card`, `muted`, `border`) and reserve the primary accent color for primary actions and active indicators only.
3. **Enforce anti-"AI slop" guardrails**
   - No gratuitous gradients, glowing shadows, rainbow badges, or uniform walls of identical cards.
   - Establish clear visual hierarchy: one focal point per viewport, crisp typography scale, generous breathing room, and real domain copy (never lorem ipsum or "Welcome to your app").
4. **Build exactly ONE Reference Page first**
   - Implement the primary screen of Vertical Slice 1 as the visual anchor.
   - Explicitly cover all four UI states (**Ready**, **Loading**, **Empty**, **Error**) plus **desktop (`1280x800`)** and **mobile (`390x844`)** layouts, keyboard focus states, and accessible labels.
5. **Visual self-check**
   - Run `npm run check:fast` and capture desktop + mobile screenshots via Stage 4 tooling if available; inspect for clipping, overflow, contrast, or alignment issues.

## Hard Exit Gate

- Semantic tokens and `docs/DESIGN_SYSTEM.md` match the implementation (no ad-hoc hardcoded hex values).
- The Reference Page handles Ready, Loading, Empty, and Error states on both desktop and mobile.
- **Human Gate 2**: Let the user review the Reference Page and confirm the visual direction before implementing remaining screens.
