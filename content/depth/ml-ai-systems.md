---
name: ML / AI Systems Literacy
slug: ml-ai-systems
category: depth
horizon: medium
summary: Designing, serving, and reasoning about ML systems — including the LLM-era patterns (retrieval, tool use, agents, evals). Bar is engineering judgement over hype.
typical_artifacts:
  - Eval harness with held-out sets, regression tracking, and qualitative review
  - Inference serving design with batching, caching, and tail-latency analysis
  - Retrieval / RAG pipeline with embedding choice, chunking rationale, and recall measurement
  - Agent / tool-use design with bounded loops, guardrails, and failure modes
common_pitfalls:
  - Demos that work once; no eval harness; no regression tracking
  - Mistaking a benchmark for a representative workload
  - Prompt engineering substituting for system design
  - Treating LLMs as deterministic; not designing for variance
  - '"RAG" as a brand name instead of an information-retrieval problem with recall metrics'
canon:
  - 'Designing Machine Learning Systems — Chip Huyen'
  - 'Rules of Machine Learning — Martin Zinkevich (Google)'
  - 'The Bitter Lesson — Rich Sutton'
  - 'vLLM and continuous batching papers (modern inference serving)'
  - 'Anthropic / OpenAI engineering posts on agents, tool use, evals (read primary sources)'
  - 'Eval-driven development posts — Hamel Husain, Eugene Yan (write your own evals)'
related:
  - system-design
  - performance-engineering
  - data-systems
  - safety
---

## What it is

ML/AI systems literacy is **building products on top of stochastic, expensive, and rapidly-evolving components** while keeping engineering rigor. The bar is treating models as one part of a system with evals, observability, fallbacks, and a cost model — not as magic.

## Depth signals

- Real eval harness with held-out data, regression CI, and human-in-the-loop review for what numbers miss
- Inference economics modeled: latency, cost per request, batch dynamics, cache hit rate
- Retrieval treated as IR — measured recall@k, chunking strategy justified, embedding choice defended
- Agent designs with explicit budget, termination conditions, tool whitelists, and audit logs
- Knowing when *not* to use an LLM (deterministic logic, simple rules, prior ML)

## Anti-signals

- "Vibes-based" evaluation; the demo is the eval
- Prompt tweaks shipped without an offline measurement
- One-shot architectures that can't be replaced when the next model lands
- No fallback when the model is slow, wrong, or down

## Rubric

**Working bar:** Ship one ML / LLM feature with a real eval harness, latency/cost budget, and a fallback path.

**Strong bar:** Own an ML system end-to-end: evals, serving, retrieval, monitoring, regression tracking. Drive quality / latency / cost on measured axes.

**Staff+/Principal bar:** Set the ML platform stance for a domain — eval infrastructure, serving patterns, retrieval primitives, agent guardrails. Make experimentation cheap and shipping safe.

## Questions to ask

- What's the eval set, and would I bet a launch on it?
- What's the unit economics — cost and latency per useful output?
- What does the failure mode look like, and what's the fallback?
- Where is the deterministic logic that should not be inside the model?
- What will we keep if the model is replaced next quarter?

## Evidence patterns

- Eval scores that correlate with user / business outcomes
- Cost-per-useful-output curves trending in the right direction
- Latency at p95 under realistic batching
- Postmortems that cite eval gaps, not "the model regressed"
