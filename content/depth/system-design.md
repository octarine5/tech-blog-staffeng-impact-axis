---
name: System Design
slug: system-design
category: depth
horizon: medium
summary: Designing real systems under real constraints — capacity, partitioning, replication, failure domains, evolution. Whiteboard fluency that survives production.
typical_artifacts:
  - Design doc with explicit non-goals, capacity model, failure-mode catalog, evolution plan
  - Back-of-envelope numbers grounded in measured baselines, not vibes
  - Sequencing plan that ships value before the architecture is "done"
  - Rollback / migration / dual-write strategy for stateful changes
common_pitfalls:
  - Architecture astronomy — generality with no first consumer
  - Picking patterns (microservices, event-sourcing, CQRS) before the problem demands them
  - No capacity numbers, so "scale" is rhetoric
  - Designing for the steady state and ignoring the transition
canon:
  - 'Designing Data-Intensive Applications — Kleppmann (the modern canon)'
  - 'Latency numbers every programmer should know — Dean / Norvig (ground truth)'
  - 'AWS Well-Architected Framework (pillars vocabulary)'
  - '"A Philosophy of Software Design" — Ousterhout'
  - 'System design interview canon — Alex Xu, Gaurav Sen (for the shared vocabulary, not the formulas)'
related:
  - distributed-systems
  - data-systems
  - modularity
  - safety
---

## What it is

System design is **the discipline of choosing the right shape before pouring concrete**. The staff move is doing this with named tradeoffs: what we are buying, what we are giving up, what evolution path we are preserving. Industry bar is grounded numbers, explicit non-goals, and a sequencing plan.

## Depth signals

- Capacity model with units: RPS, fan-out, payload size, hot-key ratio, growth rate
- Tradeoff named in writing: "we chose X over Y because under load shape Z…"
- Failure modes enumerated and their detection / recovery sketched
- Migration / dual-write / shadow / cutover plan, not just the steady state
- Explicit non-goals — what this design refuses to support

## Anti-signals

- Box-and-line diagrams without a workload assumption
- Patterns invoked by name without the constraint that motivated them
- One design answer regardless of scale (10 RPS and 10M RPS look identical)
- "We'll figure out the rollout later"

## Rubric

**Working bar:** Write a design doc with capacity numbers, two real alternatives, and the rollback plan.

**Strong bar:** Drive a cross-team design review; reduce the design surface area by killing options with measurement, not opinion.

**Staff+/Principal bar:** Set the architectural narrative for a domain. Make the design discipline reusable — templates, review norms, vocabulary. Other teams copy your shape because it works.

## Questions to ask

- What's the workload, in numbers, today and at +10x?
- What is this design *refusing* to support, and why?
- What changes if the slowest dependency triples its p99?
- What's the transition plan from today's system to this one?
- What's the smallest experiment that would change our mind?

## Evidence patterns

- Design docs cited by other teams' designs
- Capacity headroom proven under load, not assumed
- Architecture decisions that survived 2–3 years of change
- Non-goals that prevented expensive over-engineering
