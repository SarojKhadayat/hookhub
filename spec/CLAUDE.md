# HookHub — MVP Spec

## Context

Claude Code hooks are event-driven shell/HTTP/LLM triggers that run automatically at lifecycle moments (PreToolUse, PostToolUse, SessionStart, etc.). The open source community is building a growing library of useful hooks, but there's no central place to discover them. HookHub fills that gap: a read-only directory where developers can browse community hooks by category, read what each hook does, and jump straight to its GitHub repo.

MVP scope is **display only** — no auth, no submissions, no ratings. Get the hooks in front of people fast.

---

## Goals (MVP)

- Display a curated list of Claude Code hooks in a responsive grid on the home page.
- Each hook card shows: **name**, **category badge**, **short description**, and a **"View on GitHub" link**.
- Hooks are filterable by category (client-side, no server round-trip).
- Data is stored in a static TypeScript file — no database, no API calls for MVP.

## Non-Goals (MVP)

- User accounts, submissions, ratings, or comments
- Search (beyond category filter)
- Hook detail pages
- GitHub API integration or live data fetching
- Dark/light mode toggle (use system preference via Tailwind)

---

## Data Model

```ts
// lib/hooks-data.ts
export type HookCategory =
  | 'PreToolUse'
  | 'PostToolUse'
  | 'SessionStart'
  | 'SessionEnd'
  | 'Stop'
  | 'Notification'
  | 'SubagentLifecycle'
  | 'Other'

export interface Hook {
  id: string           // kebab-case slug
  name: string         // display name
  category: HookCategory
  description: string  // 1-2 sentences
  repoUrl: string      // GitHub repo URL
  author?: string      // GitHub username
}
```

Seed data: 8–12 hooks gathered from known open source repos (awesome-claude-code, claude-code-hooks-mastery, etc.).

---

## Routes & Pages

| Route | Component | Notes |
|-------|-----------|-------|
| `/`   | `app/page.tsx` | Home — hero + filter bar + hook grid |

Single-page MVP. No additional routes needed.

---

## UI Structure

### Home Page (`app/page.tsx`) — Server Component

```
<Header>          — site name "HookHub", tagline
<FilterBar>       — category pill buttons (client component)
<HookGrid>        — responsive CSS grid of <HookCard>
<Footer>          — "Submit a hook" placeholder (GitHub Issues link)
```

### Components

| File | Type | Responsibility |
|------|------|----------------|
| `components/header.tsx` | Server | Logo + tagline |
| `components/filter-bar.tsx` | Client (`'use client'`) | Category filter pills; manages active filter state |
| `components/hook-grid.tsx` | Server | Renders grid layout, accepts filtered list |
| `components/hook-card.tsx` | Server | Single hook card — name, badge, description, repo link |
| `lib/hooks-data.ts` | Data | Static array of `Hook` objects |

`FilterBar` is the **only** client component — it holds the single piece of interactive state (active category). It receives all hooks as props and passes the filtered subset down to `HookGrid` rendered inside it.

### Grid Layout

- Mobile: 1 column
- Tablet (md): 2 columns
- Desktop (lg): 3 columns
- Tailwind: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`

### HookCard Anatomy

```
┌─────────────────────────────────┐
│ [Category Badge]                │
│ Hook Name                       │
│ Short description text that     │
│ wraps across two lines max.     │
│                                 │
│ [View on GitHub →]              │
└─────────────────────────────────┘
```

- Rounded card with border + subtle shadow
- Category badge: colored pill (one color per category)
- "View on GitHub" opens in new tab (`target="_blank" rel="noopener noreferrer"`)

---

## Category Color Map

| Category | Badge color |
|----------|-------------|
| PreToolUse | blue |
| PostToolUse | green |
| SessionStart | purple |
| SessionEnd | orange |
| Stop | red |
| Notification | yellow |
| SubagentLifecycle | teal |
| Other | gray |

---

## File Changeset

1. **`lib/hooks-data.ts`** — new; seed data (8–12 hooks)
2. **`app/page.tsx`** — replace boilerplate with HookHub home layout
3. **`app/layout.tsx`** — update metadata (title, description)
4. **`components/header.tsx`** — new
5. **`components/filter-bar.tsx`** — new (client component)
6. **`components/hook-card.tsx`** — new
7. **`app/globals.css`** — minor: add any custom CSS variables for card styles if needed

No new packages needed — Tailwind v4 + Next.js 16 cover all requirements.

---

## Verification

1. Run `npm run dev` and open `http://localhost:3000`
2. Confirm hook grid renders with all seed hooks
3. Click each category filter pill — grid should update without page reload
4. Click "All" — all hooks reappear
5. Click a "View on GitHub" link — opens correct repo in new tab
6. Resize browser to mobile width — grid collapses to 1 column
7. Run `npm run lint` — no errors
8. Run `npm run build` — clean build, no type errors
