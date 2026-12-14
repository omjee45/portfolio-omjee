---
name: neon-portfolio-design
description: Design system rules for Omjee Kumar's portfolio — warm near-black ground, cream typography, single neon tube accent per project, sharp 2px corners on project pages, and data-driven routing.
---

# Neon Portfolio Design Rules

## Tokens (source of truth: `src/theme/palette.js`)
- `VOID` `#0b0a09` (`bg-void`) — project page background
- `CARBON` `#151311` (`bg-carbon`, `bg-carbon-hi` `#1c1a17`) — cards, panels, redaction bars
- `PAPER` `#fffce1` (`text-paper`) — headings and primary text
- `BONE` `#b9af95` (`text-bone`) — body copy
- `DUST` `#8b8371` (`text-dust`) — metadata, labels, breadcrumbs
- `NEON` (`magenta`, `lime`, `cyan`, `ember`, `rose`, `aqua`, `yellow`) — one unique neon per project via `--neon`

## Layout & Components
- Home page uses the cream sheet (`#fcfaf0`) with dark inset `ProjectCard` slabs (`rounded-[18px]`).
- Category and project detail pages live on `bg-void` with `rounded-[2px]` corners and hairline `border-paper/10` dividers.
- Reuse `ProjectKit` (`PageShell`, `ProjectPage`, `Section`, `ChainDiagram`, `Card`, `BulletList`, `Bullet`, `ExternalLink`, `StatusChip`, `NeonTube`) and `Redacted` for private/undisclosed work.
- All personal info comes from `src/data/site.js`; all categories, projects, and notes come from `src/data/projectIndex.js`.

## Content Truth Rules
- Never invent metrics, architecture details, demo links, or client names.
- Leave unknown fields empty with `// TODO` comments and render nothing for empty fields.
- Never render a repo or demo button when its URL is missing.
- Keep `WHATSAPP` empty unless explicitly provided; no phone numbers anywhere.

## Motion Rules
- Use GSAP inside `gsap.context(..., ref)` and revert on unmount.
- Respect `prefers-reduced-motion`.
