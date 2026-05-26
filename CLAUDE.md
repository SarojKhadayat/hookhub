# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start dev server (Turbopack, default in Next.js 16)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint directly (note: `next lint` no longer exists in v16)
```

`next build` does **not** run linting — run `npm run lint` separately.

## Architecture

Next.js 16 App Router project. All routes live under `app/`. Pages are Server Components by default; add `'use client'` only when you need interactivity, browser APIs, or hooks.

## Key Next.js 16 changes (breaking from v15)

- **Turbopack is default**: `next dev` and `next build` use Turbopack without any flags.
- **Middleware → Proxy**: The `middleware.ts` convention is replaced by `proxy.ts` at the project root. Export a `proxy` function (or default export) instead of `middleware`.
- **`next lint` removed**: Use the `eslint` CLI directly (already wired to `npm run lint`).
- **No `serverRuntimeConfig`/`publicRuntimeConfig`**: Use `process.env` in Server Components or `NEXT_PUBLIC_` env vars for client-accessible values.
- **`params` is now a Promise**: In page/layout components, `params` and `searchParams` props must be awaited — `const { id } = await params`.
- **Slow navigations**: Suspense alone is not enough to fix slow client-side navigations. You must also export `unstable_instant` from the route. See `node_modules/next/dist/docs/01-app/02-guides/instant-navigation.mdx`.
- **`cacheComponents`**: Replaces the removed `experimental.dynamicIO` flag.

## Tailwind CSS v4

This project uses Tailwind v4 configured via PostCSS (`postcss.config.mjs`). There is no `tailwind.config.js` — configuration is done in CSS using `@theme` directives inside `app/globals.css`.
