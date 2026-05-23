# impact-axis

A governing playbook for staff/principal engineers. Browse the business and
engineering impact axes the work is graded against, score your projects, draft
proposals, collect interview stories, and ingest outside-in signal from major
tech blogs and startup funding moves.

Current state: **playbook + axes skeleton** is real. Portfolio, proposals, intel,
and stories are intentional stubs that name the exact shape they'll take next.

## Run

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # static prerender of every axis + principle
```

## Layout

```
app/
  page.tsx                 # home
  axes/                    # business impact axes (index + detail)
  principles/              # engineering principle axes (index + detail)
  depth/                   # technical bar — depth + systematic thinking
  portfolio/  proposals/  intel/  stories/   # stubs — see below
content/
  axes/<slug>.md           # business impact axes
  principles/<slug>.md     # engineering principles
  depth/<slug>.md          # technical bar entries (with `canon:` of industry refs)
  portfolio/<slug>.md      # (planned) your projects
  proposals/<slug>.md      # (planned) active proposals
  intel/<yyyy-ww>.md       # (planned) weekly blog digest + funding
  case-studies/<slug>.md   # (planned) external examples per axis
  stories/<slug>.md        # (planned) STAR-format stories
lib/content.ts             # markdown + frontmatter loader
components/                # Nav, AxisCard, Stub
```

## Axis schema

Every axis (business, engineering, or depth) is one markdown file with this frontmatter:

```yaml
---
name: <Display name>
slug: <kebab-case>
category: business | engineering | depth
horizon: short | medium | long
summary: <one-line>
typical_artifacts:
  - <evidence shape>
common_pitfalls:
  - <anti-pattern>
related:
  - <other axis slug>
canon:                     # depth entries: industry-standard references
  - <book / paper / talk>  # (optional on business / engineering)
---
```

Body is freeform markdown. The detail page renders the frontmatter into meta
cards (artifacts / pitfalls / related) plus the body content underneath.

YAML gotcha: list items that start with `"` or contain `:` must be wrapped in
single quotes (`'…'`); embedded `'` is escaped by doubling (`''`).

## The seeded axes

**Business** (`content/axes/`):
big-bets · revenue-enablement · bi-improvements · efficiency ·
multi-tenant-platform · toil-reduction · customer-experience · risk-reduction

**Engineering principles** (`content/principles/`):
modularity · clarity · tech-debt · safety · simplicity · observability ·
scalability · security

**Technical bar — depth** (`content/depth/`):
system-design · distributed-systems · performance-engineering · data-systems ·
concurrency · ml-ai-systems · systematic-thinking · technical-communication ·
operational-excellence

Each one carries: what it is, signals, anti-signals, the
**starter / strong / staff+** rubric, questions to ask, and evidence patterns.
Technical-bar entries additionally carry a **`canon`** — the books, papers, and
talks that anchor the industry-standard bar so you can read the room (and prove
it in interviews and design reviews).

## Next wedges (the stubs)

The four stub pages spell out their planned shape and the smallest next step to
make each real:

- **Portfolio** — your projects mapped to axes, with measured impact and per-axis
  rubric scores. Feeds quarterly review and promo packets.
- **Proposals** — axis-framed proposals with pre-mortems auto-prompted from each
  claimed axis's pitfalls. Status pipeline. Landed proposals graduate into
  portfolio + stories.
- **Intel** — weekly digest of major eng blogs and startup funding moves,
  tagged by axis. Promote a digest entry into a case study.
- **Stories** — STAR-format stories tagged by axes/principles, with a coverage
  matrix that highlights thin areas for interview prep and promo gaps.

Each is wired into nav and renders a uniform stub page describing its
content path and next step.

## Suggested build order from here

1. **Portfolio first.** Add `content/portfolio/<slug>.md` records for active
   projects. Wire `app/portfolio/` to list and detail-render them the same way
   axes do. Re-use `lib/content.ts` (generalize from axis to "doc with axis
   refs").
2. **Stories second.** Same pattern. Once portfolio + stories exist, build the
   **coverage matrix** — read all stories, group by axis slug, render heatmap
   of where evidence is thin.
3. **Intel pipeline.** Add a Claude Code subagent at
   `.claude/agents/blog-scout.md` that pulls a configured list of RSS feeds,
   summarizes posts, tags by axis slug, and writes `content/intel/<yyyy-ww>.md`.
   Add a sibling `funding-scout` agent for startup signals.
4. **Proposals.** Reuse the axis layout. Add an "axis-fit check" component that,
   for each claimed axis, surfaces the questions and pitfalls from that axis's
   frontmatter as a pre-flight checklist.
5. **Codebase scanner** (deferred). Subagent that walks a target repo and
   proposes opportunities (efficiency, tech-debt, modularity) mapped back to
   the axes. Output: draft proposals in `content/proposals/`.

## Why this shape

- **Content as source of truth.** Markdown + frontmatter is grep-able,
  diffable, and survives the framework. Migrating off Next.js doesn't lose the
  playbook.
- **The axes are the API.** Everything else (proposals, projects, stories,
  case studies, codebase suggestions) refers to axes by slug. Adding a new
  axis is one markdown file.
- **Stubs over speculation.** Sections that don't exist yet are named, scoped,
  and have a concrete "next step" — but no half-implementation to maintain.

---

## Source control & CI

This repo is part of the [project-archiving-logistics](https://github.com/octarine5/project-archiving-logistics) portfolio sweep. It ships with:

- **One-command local boot**: `make up` (docker-compose: service + Prometheus + Grafana)
- **GitHub Actions CI** ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) — lint + tests + Docker image build to GHCR
- **Nightly load test** ([`.github/workflows/loadtest.yml`](.github/workflows/loadtest.yml)) — locust → artifact CSVs (08:23 UTC daily)
- **Daily local sync** — uncommitted work gets auto-committed and pushed each morning by a launchd job in the archiving hub

## Sample artifacts

Sample request/response pairs (or evaluation outputs, for training projects) live in [`artifacts/samples/`](artifacts/samples/) — small, committed, illustrative.
