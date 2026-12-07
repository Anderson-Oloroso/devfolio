# DevFolio — Design System & Visual World (`DESIGN.md`)

## 1. Visual World: *Kinetic Architectural Atelier*
Grounded directly in Henrik Anderson Oloroso García's engineering discipline (modular layered backends, normalized relational & vector topologies, and defensive perimeter security) and the tailored midnight-navy & architectural daylight palette of his portrait (`Hnk.jpeg`).

- **Mode:** *Experience + Persuade* — the portfolio itself behaves like a precision-engineered software artifact from the first viewport.
- **Anti-References (Explicitly Refused):**
  - Zero recycled cyberpunk HUD chrome, octagonal portrait masks, `Orbitron` sci-fi lettering, or `#00F5FF` / `#FF007F` neon washes from `my-personal-brand`.
  - Zero generic SaaS identical icon cards, purple-pink AI gradients, tracked-out ALL-CAPS eyebrows above every heading, or emoji standing in for icons.

## 2. Color Tokens (Dual-Theme WCAG AA+)

### Dark Theme — *Obsidian Atelier* (Default)
| Token | Value | Role |
|---|---|---|
| `--bg-canvas` | `#070A10` | Primary architectural void |
| `--bg-surface` | `#0D121C` | Elevated structural plane |
| `--bg-elevated` | `#131B29` | Interactive inspector & drawer surface |
| `--fg-primary` | `#F3F6FC` | Titanium headline & primary ink (`17.4:1`) |
| `--fg-secondary` | `#9AA8BF` | Balanced editorial prose (`6.8:1`) |
| `--fg-muted` | `#697892` | Metadata, timestamps, coordinates (`4.6:1`) |
| `--accent-primary` | `#10B981` | **Jade Signal** — verified state, primary actions, active nodes |
| `--accent-secondary` | `#38BDF8` | **Optical Azure** — vector embeddings & dataflow pathways |
| `--accent-tertiary` | `#F59E0B` | **Amber Chronograph** — live status & architecture callouts |
| `--border-hairline` | `rgba(148, 163, 184, 0.14)` | Structural grid & card framing |

### Light Theme — *Daylight Blueprint*
| Token | Value | Role |
|---|---|---|
| `--bg-canvas` | `#F5F8FC` | Crisp architectural alabaster |
| `--bg-surface` | `#FFFFFF` | Clean elevated sheet |
| `--bg-elevated` | `#EBF1F8` | Secondary blueprint plane |
| `--fg-primary` | `#0B1220` | Deep navy ink harmonizing with Henrik's blazer (`17.1:1`) |
| `--fg-secondary` | `#3E4E68` | Editorial body copy (`7.6:1`) |
| `--fg-muted` | `#5B6B86` | Technical annotations (`5.1:1`) |
| `--accent-primary` | `#059669` | Deep Emerald Signal |
| `--accent-secondary` | `#0284C7` | Blueprint Cobalt |
| `--accent-tertiary` | `#D97706` | Warm Ochre Signal |
| `--border-hairline` | `rgba(15, 23, 42, 0.11)` | Precision drafting lines |

## 3. Typography
- **Display & Headings (`--font-display`):** `'Bricolage Grotesque'` (600–800) — distinctive variable grotesque with architectural ink traps, tight display tracking (`-0.035em`), `text-wrap: balance`.
- **Editorial Body (`--font-sans`):** `'Plus Jakarta Sans'` (400–600) — high-legibility geometric humanist prose constrained to `62–72ch` measure with `1.65` line-height.
- **Code, Schemas & Telemetry (`--font-mono`):** `'JetBrains Mono'` (400–600) — reserved strictly for layer pipelines (`routes → controllers → services → repositories`), version tags (`v0.3.1`), latency/vector dimensions (`3072-dim Cosine`), and commit/UTC telemetry (`tabular-nums`).

## 4. Motion & Spatial Choreography
- **Signature Entrance:** Orchestrated above-the-fold SVG brand path reveal + staggered exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`) hero composition.
- **Spatial Continuity:** Shared `layoutId` active pill transitions across navigation tabs, language switcher (`ES` / `EN`), stack workbench domains, and project category filters.
- **Reduced Motion Contract:** Full support for `prefers-reduced-motion: reduce` (disables continuous canvas drift and spring translations while keeping instant state clarity).
- **Browser Surfaces:** Custom themed text `::selection`, `scrollbar-color`, visible keyboard `:focus-visible` rings, and `font-variant-numeric: tabular-nums`.
