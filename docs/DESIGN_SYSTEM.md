# Design System & Visual Constraints (DESIGN_SYSTEM.md)

> 中文版: [DESIGN_SYSTEM.zh-CN.md](./DESIGN_SYSTEM.zh-CN.md)

This spec serves **scenarios with no design mockups, where shadcn/ui + Tailwind CSS v4 is used to quickly ship high-quality web apps**. All page and component development must follow it; when a business needs a custom brand style, update this file and `src/app/globals.css` first, then build the baseline reference page.

---

## 1. Core Aesthetic Principles (Anti-"AI Template Look" Hard Rules)

- **Restrained, neutral, hierarchical**: over 90% of the area uses neutral colors (`background`, `card`, `muted`, `border`), with a single accent color (`primary`) used only on primary buttons, the currently active state and key focus.
- **No meaningless decoration**:
  - No large purple-blue gradient backgrounds, rainbow tags, glow shadows or excessive motion;
  - Do not uniformly stuff all content into a wall of equal-width cards (combine open typographic areas, thin-bordered lists, columns and cards to create rhythm);
  - No Emoji as UI icons (use `lucide-react` line icons consistently).
- **Real copy**: no Lorem Ipsum or empty slogans (e.g. "Welcome to your app"); all placeholder content must be close to real business semantics.

---

## 2. Semantic Design Tokens (Source: `src/app/globals.css`)

Business components **must not hardcode scattered hex color values**; consume Tailwind semantic classes uniformly:

| Use                                | Semantic Classes                                           | Constraint                                                                    |
| :--------------------------------- | :--------------------------------------------------------- | :---------------------------------------------------------------------------- |
| Page background                    | `bg-background text-foreground`                            | Clean cool-white in light mode, dark gray-black in dark mode                  |
| Cards & containers                 | `bg-card text-card-foreground border-border`               | 1px thin structural border, avoid heavy drop shadows                          |
| Secondary surfaces & helper text   | `bg-muted text-muted-foreground`                           | For label backgrounds, secondary descriptions, code blocks                    |
| Primary accent                     | `bg-primary text-primary-foreground`                       | Only for primary action buttons, core active states and key markers           |
| Semantic success / warning / error | `text-emerald-700` / `text-amber-700` / `text-destructive` | Must be paired with text or an icon; status cannot be conveyed by color alone |

---

## 3. Typography & Responsive Breakpoints

- **Fonts**: body and headings use `Geist` (`font-sans`); commands, paths, data IDs and timestamps use `Geist Mono` (`font-mono`); numeric metrics enable `tabular-nums`.
- **Type scale**:
  - Page title: `text-2xl sm:text-3xl font-semibold tracking-tight`
  - Section title: `text-lg font-semibold tracking-tight`
  - Card title: `text-base font-medium`
  - Body text: `text-sm leading-6`
  - Secondary metadata: `text-xs text-muted-foreground`
- **Dual-endpoint layout acceptance baseline**:
  - Desktop: `1280x800` (content area max width `max-w-6xl`, sensible two-column/sidebar layouts, no overly long single-line text)
  - Mobile: `390x844` (auto-stack into a single column, no horizontal scrollbar or truncated/overlapping button text)

---

## 4. Mandatory Four States & Accessibility Requirements

Any data-driven view or interactive module must cover the following before delivery:

1. **Ready**: clear information hierarchy, primary action visible at a glance.
2. **Loading**: a skeleton screen consistent with the real content structure, or explicit loading feedback, avoiding severe layout jumps.
3. **Empty**: explain why it is currently empty and provide a clear next-step action button (CTA).
4. **Error**: use `Alert` (`variant="destructive"`) to give an understandable failure reason and a retry entry point, without exposing raw stack traces.
5. **Accessibility (a11y)**: all interactions use semantic primitives (`src/components/ui/*`), support keyboard `Tab` / arrow-key navigation, and have a clear `focus-visible` focus ring and accessible names.
