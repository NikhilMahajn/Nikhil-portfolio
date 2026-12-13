# AGENTS.md

Personal portfolio and blog for Nikhil Mahajan. Next.js 14 App Router, React 18, TypeScript, Tailwind, shadcn/ui, Magic UI. Deployed on Vercel.

## Commands

Use **pnpm** (`pnpm-lock.yaml` is the only lockfile; no npm/yarn lockfile).

- `pnpm dev` — dev server on :3000
- `pnpm build` — production build; the main validation step
- `pnpm lint` — `next lint`
- `pnpm exec tsc --noEmit` — typecheck (there is no `typecheck` script)

There is no test suite. Don't invent test commands; verify with lint + typecheck/build.

## Content model (most edits happen here)

- `src/data/resume.tsx` is the single source of truth for the homepage, site metadata, and chatbot. Update `DATA` here rather than hardcoding content in components. It is exported `as const`, so inferred types are narrow/readonly.
- `public/resume.pdf` is the live resume linked from `contact.social.Resume` and listed in `src/app/sitemap.ts`. Keep it in sync with `DATA`. `public/backend_resume.pdf` is an unused older copy (formerly referenced by the sitemap).
- Resume link must stay root-relative (`/resume.pdf`), because the link also renders on `/blog/*`; `./resume.pdf` breaks outside the homepage.
- Blog posts are `content/*.mdx`, named `YYYY-MM-DD-slug.mdx`; the URL slug is the filename with the date prefix stripped (`/blog/<slug>`). Required frontmatter: `title`, `publishedAt`, `summary`; optional `image`. `src/data/blog.ts` reads `content/` from `process.cwd()` at build time, so run commands from the repo root. Posts are sorted by `publishedAt` descending. Old dated URLs redirect to the new slug via `next.config.mjs`.
- Images referenced by `DATA` live in `public/` and use root-relative paths (e.g. `/learnlabs.png`).

## Architecture notes

- `src/app/page.tsx` hardcodes the section order: hero, about, work, education, skills, coding profiles, projects, hackathons, contact, chatbot. Adding a field to `DATA` does not add a section by itself.
- `src/app/layout.tsx` builds metadata from `DATA` and renders the global `Navbar`; the body is constrained to `max-w-2xl`.
- `src/components/chatbot.tsx` is client-side and calls Groq directly from the browser (`api.groq.com`) using `NEXT_PUBLIC_GROQ_API_KEY` from `.env.local`. Chat fails without that key. Its system prompt is generated from `DATA`, so resume edits propagate to it automatically.
- shadcn/ui config is in `components.json` (new-york style, CSS variables). The `@/*` alias maps to `src/*` (`tsconfig.json`). Add primitives under `src/components/ui/`; custom Magic UI effects are in `src/components/magicui/`.
- Styling: `tailwind.config.ts` plus globals in `src/app/globals.css`. Dark mode uses `next-themes` class strategy.

## SEO / indexing

- Metadata lives in `src/app/layout.tsx` (root), `src/app/blog/page.tsx`, and `src/app/blog/[slug]/page.tsx`. Every new route needs its own `alternates.canonical`; otherwise it inherits the homepage canonical.
- `src/app/sitemap.ts` is generated at build time and automatically includes every `content/*.mdx` post plus `/` and `/blog`. New posts need no sitemap edit.
- `src/app/og/route.tsx` generates the 1200x630 OG image (`/og?title=...`). A non-SVG frontmatter `image` overrides it; SVG images fall back to `/og` because social crawlers do not render SVG previews.
- `next.config.mjs` sends `X-Robots-Tag: noindex` on Vercel preview deployments so previews do not compete with production.
- The production URL is duplicated in `DATA.url`, `src/app/sitemap.ts`, and `src/app/robots.ts`; update all of them if the domain changes.
- Google Search Console verification meta is hardcoded in `layout.tsx`. Submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools after deploying.

## Automated blog agent

- `.github/workflows/blog-agent.yml` runs daily at 02:30 UTC (plus manual dispatch), opens a PR, then squash-merges it once `pnpm build` passes, so posts publish without review.
- `scripts/blog-agent/generate.mjs` fetches fresh signals from Hacker News, GitHub Search, and DEV Community, asks Gemini or Groq for a post, validates it, and writes `content/YYYY-MM-DD-slug.mdx`.
- Requires repository secret `GEMINI_API_KEY` or `GROQ_API_KEY`; see `scripts/blog-agent/README.md` for setup and repo permission requirements.
- The workflow runs `pnpm build` before pushing, so a draft PR is only created when the generated post builds.
- Generated files are `.mdx` by extension but must remain plain GFM Markdown; the renderer does not compile JSX/imports.
- Only one `blog-agent/*` PR may be open at a time.

## Gotchas

- Project entries mix string tags (`technologies`) with JSX icons in `links`; follow the existing shape in `resume.tsx`.
- `getPost` returns `null` for missing slugs and the blog page calls `notFound()`, so unknown slugs return a real 404 instead of a soft 404.
- To diff portfolio content against the PDF resume: `pdftotext -layout public/resume.pdf -`.
- The Groq model name is hardcoded in `chatbot.tsx` (`openai/gpt-oss-120b`); change it there if the API rejects it.
