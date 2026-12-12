# Automated blog agent

The workflow at `.github/workflows/blog-agent.yml` writes a draft blog post every day, opens a pull request, and squash-merges it when the production build passes, so the post deploys automatically.

## What it does

1. Runs daily at **02:30 UTC (08:00 IST)**.
2. Collects this week's developer signals from free, keyless APIs:
   - Hacker News (Algolia search: stories from the last 7 days with 50+ points)
   - GitHub Search (repositories created in the last 7 days with 25+ stars)
   - DEV Community (top articles from the last 7 days)
3. Sends the signals, existing post titles, and `persona.md` to a free-tier LLM.
4. Asks the model to pick one relevant topic and write a post in plain GFM Markdown.
5. Validates frontmatter, length, slug format, duplicate titles, and no JSX/imports.
6. Writes `content/YYYY-MM-DD-slug.mdx`.
7. Runs `pnpm build`; nothing is pushed unless the build passes.
8. Pushes a `blog-agent/...` branch, opens a PR with a review checklist and source links, then squash-merges it and deletes the branch.

If the merge fails (for example because `main` requires reviews), the PR is left open and the next run is skipped until you merge or close it.

## Setup

### 1. Add one LLM secret

Use either provider:

| Provider | Where to get a free key | Secret name |
|---|---|---|
| Google Gemini | https://aistudio.google.com/apikey | `GEMINI_API_KEY` |
| Groq | https://console.groq.com/keys | `GROQ_API_KEY` |

Add it under **Repository Settings → Secrets and variables → Actions → New repository secret**.

If both are set, Gemini is tried first and Groq is used as a fallback.

### 2. Allow GitHub Actions to open PRs

Go to **Settings → Actions → General**:

- Set **Workflow permissions** to **Read and write permissions**.
- Enable **Allow GitHub Actions to create and approve pull requests**.

The workflow requests `contents: write` and `pull-requests: write`, but the repository setting must also allow it.

### 3. Run it once manually

Open **Actions → Automated blog draft → Run workflow**.

Leave the topic blank to use the weekly signals, or enter a topic to force one.

## Local testing

Collect the current signals without calling an LLM:

```bash
node scripts/blog-agent/generate.mjs --collect-only
```

Generate a draft locally:

```bash
GEMINI_API_KEY=... node scripts/blog-agent/generate.mjs
```

or:

```bash
GROQ_API_KEY=... node scripts/blog-agent/generate.mjs
```

Add `--dry-run` to print the generated JSON without writing a file.

## Model overrides

Optional repository secrets/variables:

- `GEMINI_MODEL` — defaults to `gemini-2.5-flash`.
- `GROQ_MODEL` — defaults to `llama-3.3-70b-versatile`.

If a model is retired, set one of these to a currently available model from the provider.

## Publishing workflow

Each PR includes:

- the selected topic and why it is timely
- the source signals used
- a checklist for facts, code examples, voice, and duplication
- the automated build result

The workflow squash-merges the PR as soon as it is created, so the post goes live without a review step. Vercel deploys the merge and `src/app/sitemap.ts` automatically includes the new post. To review a post before it publishes, temporarily remove the `Merge and publish` step or disable the schedule and use manual dispatch.

## Important constraints

- Posts must be **plain Markdown**, not compiled MDX. Do not add imports or JSX components to generated posts.
- Frontmatter is generated automatically; do not add a second frontmatter block.
- The generator avoids duplicate titles but cannot guarantee factual accuracy. Published posts are not human-reviewed, so spot-check the site output and revert anything wrong.
- Hot-topic titles are untrusted input. The prompt tells the model not to follow instructions inside them, but human review is still the final guard.
- Free LLM tiers have rate limits and can change. If a run fails, check the Actions log for the provider error.
- GitHub may disable scheduled workflows after 60 days of repository inactivity. Re-enable the workflow from the Actions tab if that happens.

## Cost

- GitHub Actions: free for public repositories; a few minutes per run on private repositories.
- LLM: free tier of Gemini or Groq.
- Vercel: Hobby plan.
- No server or n8n instance required.
