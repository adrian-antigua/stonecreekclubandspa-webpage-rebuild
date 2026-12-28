# Stone Creek Club & Spa — Website Redesign (Proof of Concept)

## What this is
A fully designed proof-of-concept redesign of https://www.stonecreekclubandspa.com for
Stone Creek Club & Spa — "The Northshore Sports Resort" — a privately owned, limited-
enrollment club in Covington, LA (Northshore of Lake Pontchartrain), open since 2009.
It is NOT production yet. Forms are emailed to staff once `NEXT_PUBLIC_FORMS_LIVE=true` (demo mode until launch). The goal is to show ownership what a site that
matches the property could look like.

The current site is a HubSpot template: stock blocks, a logo that's a 350px PNG, class
schedules and menus as linked PDFs, and most section copy identical across pages. The
business is a genuine resort — 19 lit courts, two saltwater pools, a full-service spa with
a Vichy shower, a café, a childcare center, 80+ weekly classes, adult-only locker rooms with
cold plunge and eucalyptus wet sauna. The redesign's job is to make the site feel like
turning onto the property.

## Audience & positioning
- Affluent Northshore families and professionals, 30–65. Tennis is a core identity, not
  an add-on. Spa, café, and childcare make it an all-day destination.
- Their own line, used everywhere: **"Your Everyday Getaway."** Keep it. It's good.
- Their self-description: "I can't call it a gym, because that would be an understatement."
  (member review). "The Northshore Sports Resort." Resort is the word.
- Tone: gracious, unhurried, Southern-hospitality premium. Closer to a hotel than a gym.
  No "crush your goals," no fitness-bro energy, no urgency tactics.

## Stack & rules
- Next.js (App Router) + TypeScript + Tailwind CSS. No component libraries. Build
  primitives in `src/components/ui`.
- Mobile-first. Every page finished at 375px and 1440px.
- All imagery in `/public`. Never hotlink from stonecreekclubandspa.com. Where no photo is
  available, use a labeled placeholder block with alt text describing the shot.
- YouTube: embed by ID via `<iframe src="https://www.youtube.com/embed/{id}">`. No API.
- Forms: site forms (including the employment application and résumé) post to `/api/forms`, the
  only code that knows how they're delivered: emailed to staff through Resend (the club left
  HubSpot). Until `NEXT_PUBLIC_FORMS_LIVE=true` they show the toast "Demo mode: this form isn't
  connected yet." Court reservations link to Club Automation. Never fake a real submission.
- Content: pull ALL copy, prices, hours, staff names, and addresses from
  `/reference/content.md`. If missing there, write `[TBD]`. Never invent.
- Accessibility: semantic HTML, alt text everywhere, visible focus, AA contrast.
- Commit after each page. Small, named commits.

## Design direction
Reference screenshots in `/reference/design/` plus `design-notes.md`. Same editorial,
luxury-hospitality system as the references, tuned for a Louisiana resort:

1. **Full-bleed cinematic hero** — the virtual-tour video or a wide property/courts shot,
   2–4 word uppercase serif headline, one line, one CTA, scroll cue.
2. **Editorial typography** — serif display (Fraunces / Cormorant Garamond / Playfair) +
   clean sans body — Calibri per the club brand manual (served as Carlito). Large scale, generous leading, tracked uppercase
   eyebrows.
3. **Palette** — From the club Logo Spec Sheet: PMS 542 / PMS 544 sky blues and PMS Cool Grey 8.
   Anchor: a deep slate or navy that the sky blue sits on; neutral: warm stone/cream;
   accent: the logo's sky blue, used sparingly. Clay-court terracotta may appear only in
   photography. No pure black, no pure white, no SaaS blue.
4. **Alternating image/text sections** — eyebrow → short headline → 2–3 sentences →
   text-link CTA, large photo alongside, left/right alternating, py-24 to py-40.
5. **Minimal nav** — logo left, 7 links (Membership, Training, Group Fitness, Tennis, Spa,
   Kids, Café — the club asked for separate Training and Group Fitness tabs), one solid CTA ("Schedule a Visit"), phone visible on desktop. Transparent over
   hero, solid on scroll. Full-screen overlay menu on mobile. "Member Login" as a quiet
   text link, not a button.
6. **Subtle motion** — fade-up scroll reveal, slow hero zoom. Nothing bouncy.
7. **Horizontal card rails** for amenities and programs — image, small label, one line.
8. **Stat band** — their own "19 Courts / 25 Meters / 75+ Classes" block, set large in the
   serif, is already the right idea. Keep it and make it beautiful.
9. **Social proof as design** — big serif pull quotes with attribution.
10. **Dark footer** — logo, address, phone, hours (club / spa / Pebble Creek / café),
    nav columns, social, awards line, legal.

### Layout system (adopted Dec 2026 from peak-sports-club-webpage-rebuild.vercel.app — structure only, Stone Creek palette/type kept)
- **Tones, not color bands.** Every section declares one tone class — `tone-stone`, `tone-sand`
  (light) or `tone-slate`, `tone-slate-2` (dark). Children use semantic utilities only:
  `text-fg`, `text-fg-muted`, `text-em`, `bg-accent`/`text-on-accent`, `border-line`, `bg-rule`,
  `bg-surface`. Never raw palette classes inside a section. Alternate light/dark down the page.
- **Numbered eyebrows**: `01 ——— Label` (`<Eyebrow number="01">`, `SectionHeading number=`).
  Number sections in page order; `00` for the home intro.
- **Headlines**: plain line + italic emphasized closing phrase in `--t-em`
  (`<Headline emphasis="thrives.">Where tennis</Headline>`, `title` + `emphasis` props).
- **Buttons**: square, tracked uppercase; solid = accent, outline = `border-fg/40`; text links
  use `link-grow` and end in "→".
- Primitives: `NumberedList` (hairline rows), `PhotoBand` (full-bleed photo, text bottom-left),
  `FilmBlock` (poster + round play button → video dialog), `ClosingBand` (above every footer),
  `Hero` (bottom-anchored, eyebrow, emphasis, subline, CTA + secondary link, hairline scroll cue).
- Nav: logo, seven links at xl, Member Login, "Schedule a Visit", and a **Menu** button that opens
  a numbered full-screen menu (`menuGroups` in `src/content/site.ts`) at every breakpoint.

What NOT to do: icon bento grids, gradient buttons, SaaS pricing tables, emoji, stock
dumbbell photos, HubSpot-style stacked full-width color bands.

## Site map
- `/` Home — hero ("YOUR EVERYDAY GETAWAY"), intro, stat band (19 courts / 2 pools /
  80+ classes / since 2009), amenity rail, three alternating sections (Tennis, The Spa,
  Family & Pebble Creek), video (virtual tour), pull quote, membership CTA, location strip.
- `/membership` — "Everyday Getaway" intro; Individual / Couple / Family as editorial
  cards with real rates and enrollment fees; New Member Benefits list; month-to-month
  promise; Member Services team grid (6 people, photos as placeholders unless provided);
  TrainAway passport note; schedule-a-visit DemoForm.
- `/training` — Personal Training, SHIFT Studio (logo, reel, schedule + PDF), Fascial Stretch
  Therapy (own menu entry), Pilates/FITCORE. `/fitness` redirects here.
- `/group-fitness` — 80+ classes, 5 studios, heated program, the Winter 2027 schedule as a
  filterable table from static JSON with a PDF download, fitness floor, adult-only hours.
- `/tennis` — "Where Tennis Thrives": 9 clay Hydro-Courts, 5 hard courts, 4 pickleball,
  practice court, 12,000W lighting; Adult / Junior / Pickleball / Meet Our Pros sections;
  awards.
- `/spa` — "Escape to The Spa at Stone Creek": intro, Creekside Retreat packages,
  Massages, Facials, Body, Nails as an elegant menu (accordion or columns, not a PDF);
  spa amenities (cold plunge, wet sauna, whirlpool); spa hours; Google reviews;
  book DemoForm.
- `/kids` — Pebble Creek childcare (ages, 2-hr limit, hours, CPR staff, playground,
  iWall), Parent's Night Out, Birthday Parties, Youth Fitness, Jr Tennis, Swim Lessons
  (SafeWater partner), Childcare Director contact.
- `/cafe` — The Café at Stone Creek: philosophy, hours, menu highlights (`[TBD]` until
  the PDF is parsed), catering mention.
- `/about` — Our Story (owners built it for their employees, evolved into a resort;
  opened 2009), Mission, Vision, Values (five, verbatim), awards, community partners,
  hours page content, map.
- `/contact` — address, map embed, phone, all hours, schedule-a-visit form (also takes general questions).
- `/events` — upcoming events read from Perch's public feed (`src/content/events.ts`), rendered in
  the site's design and refreshed every few minutes. Staff manage events in Perch, not in code.

## Reference folder
- `/reference/content.md` — content source of truth
- `/reference/brand/` — logo, downloaded photos, current-site screenshots
- `/reference/design/` — reference-site screenshots + `design-notes.md`
- `/reference/videos.md` — YouTube IDs

---

# Claude Code Configuration - RuFlo V3

## Behavioral Rules (Always Enforced)

- Do what has been asked; nothing more, nothing less
- NEVER create files unless they're absolutely necessary for achieving your goal
- ALWAYS prefer editing an existing file to creating a new one
- NEVER proactively create documentation files (*.md) or README files unless explicitly requested
- NEVER save working files, text/mds, or tests to the root folder
- Never continuously check status after spawning a swarm — wait for results
- ALWAYS read a file before editing it
- NEVER commit secrets, credentials, or .env files

## File Organization

- NEVER save to root folder — use the directories below
- Use `/src` for source code files
- Use `/tests` for test files
- Use `/docs` for documentation and markdown files
- Use `/config` for configuration files
- Use `/scripts` for utility scripts
- Use `/examples` for example code

## Project Architecture

- Follow Domain-Driven Design with bounded contexts
- Keep files under 500 lines
- Use typed interfaces for all public APIs
- Prefer TDD London School (mock-first) for new code
- Use event sourcing for state changes
- Ensure input validation at system boundaries

### Project Config

- **Topology**: hierarchical-mesh
- **Max Agents**: 15
- **Memory**: hybrid
- **HNSW**: Enabled
- **Neural**: Enabled

## Build & Test

```bash
# Build
npm run build

# Test
npm test

# Lint
npm run lint
```

- ALWAYS run tests after making code changes
- ALWAYS verify build succeeds before committing

## Security Rules

- NEVER hardcode API keys, secrets, or credentials in source files
- NEVER commit .env files or any file containing secrets
- Always validate user input at system boundaries
- Always sanitize file paths to prevent directory traversal
- Run `npx @claude-flow/cli@latest security scan` after security-related changes

## Concurrency: 1 MESSAGE = ALL RELATED OPERATIONS

- All operations MUST be concurrent/parallel in a single message
- Use Claude Code's Task tool for spawning agents, not just MCP
- ALWAYS batch ALL todos in ONE TodoWrite call (5-10+ minimum)
- ALWAYS spawn ALL agents in ONE message with full instructions via Task tool
- ALWAYS batch ALL file reads/writes/edits in ONE message
- ALWAYS batch ALL Bash commands in ONE message

## Swarm Orchestration

- MUST initialize the swarm using CLI tools when starting complex tasks
- MUST spawn concurrent agents using Claude Code's Task tool
- Never use CLI tools alone for execution — Task tool agents do the actual work
- MUST call CLI tools AND Task tool in ONE message for complex work

### 3-Tier Model Routing (ADR-026)

| Tier | Handler | Latency | Cost | Use Cases |
|------|---------|---------|------|-----------|
| **1** | Agent Booster (WASM) | <1ms | $0 | Simple transforms (var→const, add types) — Skip LLM |
| **2** | Haiku | ~500ms | $0.0002 | Simple tasks, low complexity (<30%) |
| **3** | Sonnet/Opus | 2-5s | $0.003-0.015 | Complex reasoning, architecture, security (>30%) |

- Always check for `[AGENT_BOOSTER_AVAILABLE]` or `[TASK_MODEL_RECOMMENDATION]` before spawning agents
- Use Edit tool directly when `[AGENT_BOOSTER_AVAILABLE]`

## Swarm Configuration & Anti-Drift

- ALWAYS use hierarchical topology for coding swarms
- Keep maxAgents at 6-8 for tight coordination
- Use specialized strategy for clear role boundaries
- Use `raft` consensus for hive-mind (leader maintains authoritative state)
- Run frequent checkpoints via `post-task` hooks
- Keep shared memory namespace for all agents

```bash
npx @claude-flow/cli@latest swarm init --topology hierarchical --max-agents 8 --strategy specialized
```

## Swarm Execution Rules

- ALWAYS use `run_in_background: true` for all agent Task calls
- ALWAYS put ALL agent Task calls in ONE message for parallel execution
- After spawning, STOP — do NOT add more tool calls or check status
- Never poll TaskOutput or check swarm status — trust agents to return
- When agent results arrive, review ALL results before proceeding

## V3 CLI Commands

### Core Commands

| Command | Subcommands | Description |
|---------|-------------|-------------|
| `init` | 4 | Project initialization |
| `agent` | 8 | Agent lifecycle management |
| `swarm` | 6 | Multi-agent swarm coordination |
| `memory` | 11 | AgentDB memory with HNSW search |
| `task` | 6 | Task creation and lifecycle |
| `session` | 7 | Session state management |
| `hooks` | 17 | Self-learning hooks + 12 workers |
| `hive-mind` | 6 | Byzantine fault-tolerant consensus |

### Quick CLI Examples

```bash
npx @claude-flow/cli@latest init --wizard
npx @claude-flow/cli@latest agent spawn -t coder --name my-coder
npx @claude-flow/cli@latest swarm init --v3-mode
npx @claude-flow/cli@latest memory search --query "authentication patterns"
npx @claude-flow/cli@latest doctor --fix
```

## Available Agents (60+ Types)

### Core Development
`coder`, `reviewer`, `tester`, `planner`, `researcher`

### Specialized
`security-architect`, `security-auditor`, `memory-specialist`, `performance-engineer`

### Swarm Coordination
`hierarchical-coordinator`, `mesh-coordinator`, `adaptive-coordinator`

### GitHub & Repository
`pr-manager`, `code-review-swarm`, `issue-tracker`, `release-manager`

### SPARC Methodology
`sparc-coord`, `sparc-coder`, `specification`, `pseudocode`, `architecture`

## Memory Commands Reference

```bash
# Store (REQUIRED: --key, --value; OPTIONAL: --namespace, --ttl, --tags)
npx @claude-flow/cli@latest memory store --key "pattern-auth" --value "JWT with refresh" --namespace patterns

# Search (REQUIRED: --query; OPTIONAL: --namespace, --limit, --threshold)
npx @claude-flow/cli@latest memory search --query "authentication patterns"

# List (OPTIONAL: --namespace, --limit)
npx @claude-flow/cli@latest memory list --namespace patterns --limit 10

# Retrieve (REQUIRED: --key; OPTIONAL: --namespace)
npx @claude-flow/cli@latest memory retrieve --key "pattern-auth" --namespace patterns
```

## Quick Setup

```bash
claude mcp add claude-flow -- npx -y @claude-flow/cli@latest
npx @claude-flow/cli@latest daemon start
npx @claude-flow/cli@latest doctor --fix
```

## Claude Code vs CLI Tools

- Claude Code's Task tool handles ALL execution: agents, file ops, code generation, git
- CLI tools handle coordination via Bash: swarm init, memory, hooks, routing
- NEVER use CLI tools as a substitute for Task tool agents

## Support

- Documentation: https://github.com/ruvnet/claude-flow
- Issues: https://github.com/ruvnet/claude-flow/issues
