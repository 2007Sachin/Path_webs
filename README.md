# Pathwisse Growth Website

The content-led growth site for Pathwisse: audience pages for students, colleges and enterprises, career and skill guides, a free career audit, and a consent-first lead and analytics pipeline.

```mermaid
flowchart LR
    V[Visitor] --> A[Audience pages<br/>students, colleges, enterprise]
    V --> C[Career and skill guides,<br/>blog, comparisons]
    V --> CA[Career audit<br/>start → assessment → result → roadmap]
    A & C & CA --> F[Lead forms]
    F --> L[/api/leads<br/>validate, de-dupe, rate-limit/]
    L --> D[(Cloudflare D1<br/>leads with UTM attribution)]
    L --> CRM[CRM sync + email queue]
    V -. opt-in only .-> E[/api/events<br/>page, scroll, CTA events/]
    E --> D
```

## What it does

- **Programmatic content:** career roadmaps, skill guides and blog pages generated from typed content in `content/`, with a sitemap and robots rules.
- **Career audit:** a guided start → assessment → result → roadmap flow for students.
- **Lead capture:** validated forms for demos and enquiries; the API checks origin, de-duplicates, limits repeat submissions per email per hour, stores UTM attribution and syncs to a CRM.
- **Consent-first analytics:** nothing is tracked until the visitor allows it. With consent, page views, 50% and 90% scroll depth, CTA clicks and audience choices are recorded.

## Tech stack

Next.js-compatible app on [vinext](https://github.com/cloudflare/vinext) (Cloudflare Workers) · TypeScript · Tailwind CSS, shadcn/ui · Cloudflare D1 with Drizzle ORM · Zod · GitHub Actions CI

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm run install:ci     # locked install
npm run dev            # dev server with HMR, from port 5173
```

| Command | What it does |
| --- | --- |
| `npm run build` | Build the deployable Worker |
| `npm start` | Preview the built Worker locally with D1 |
| `npm run lint` / `npm run typecheck` / `npm test` | Checks, also run in CI on every push and pull request |
| `npm run db:generate` | Generate Drizzle migrations after schema changes |

**Local database:** after `npm run build`, apply each pending migration in `drizzle/` in order:

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/<migration>.sql
```

Generated `.sites-runtime/`, `.wrangler/` and `.vinext/` folders are local state and are git-ignored. Hosting specifics (runtime profiles, the optional ChatGPT sign-in helpers in `app/chatgpt-auth.ts`, D1/R2 bindings in `.openai/hosting.json`) follow the vinext Sites starter conventions.

## Project structure

```text
app/              Routes: audience pages, career audit, resources, contact, API (leads, events)
components/       Career audit, lead forms, UI kit
content/          Typed page, career, skill and blog content
db/, drizzle/     D1 schema (leads, events) and migrations
scripts/          Install, dev and build helpers
```
