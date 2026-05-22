---
name: Safety
slug: safety
category: engineering
horizon: medium
summary: Make failures small, slow, and reversible. Reduce blast radius; detect fast; recover faster. Assume the system will fail — design for it.
typical_artifacts:
  - Blast-radius diagrams (who is affected when this fails)
  - Rollout/rollback design with feature flags or staged exposure
  - SLOs and error budgets with explicit burn policy
  - Game-day / chaos / failure-injection results
common_pitfalls:
  - Adding redundancy that hides single points of failure
  - Defensive code at internal boundaries you control (trust + boundaries instead)
  - Treating reliability as "more nines" instead of "smaller failures"
  - Safety mechanisms that only get exercised during the incident
related:
  - risk-reduction
  - observability
  - modularity
---

## What it is

Safety is **the design discipline of making failure boring**. A safe system fails in small, contained, recoverable ways instead of unbounded ones. The goal is not zero failures — it's failures whose blast radius is smaller than the consequence threshold.

## Heuristics

- Validate at system boundaries; trust internal invariants
- Stage every change: dark launch → canary → fractional → full
- A new dependency is a new failure mode — earn its place
- The best rollback is the one you've actually used recently
- Detection latency is half the recovery latency

## Anti-signals

- "It can't fail because X" — X will eventually be false
- A rollback path that's never been tested
- Error handling that papers over violated invariants
- Centralization of failure (one queue, one DB, one config) without isolation

## What good looks like

**Starter:** Add a feature flag to one high-risk change; practice the rollback before you need it.

**Strong:** Design and run a system with SLOs, error budgets, and graceful degradation; reduce blast radius for one named failure mode.

**Staff+/Principal:** Own the safety posture for a domain. Codify staged-rollout, isolation, and recovery patterns as defaults. Run game-days that surface real failure modes before customers do.

## Questions to ask

- What's the worst that happens when this fails, and to whom?
- How fast do we detect, and how fast can we recover?
- What's the rollback, and when did we last use it?
- What single thing, if broken, breaks everything?
