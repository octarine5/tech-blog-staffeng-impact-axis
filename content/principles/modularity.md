---
name: Modularity
slug: modularity
category: engineering
horizon: medium
summary: Boundaries that let parts of the system evolve independently. The right interfaces in the right places — and the discipline to stop carving.
typical_artifacts:
  - Module boundary docs (what's in, what's out, what crosses)
  - Public interface contracts with versioning policy
  - Dependency graphs before/after
  - Deprecation timelines for the parts being absorbed
common_pitfalls:
  - Module boundaries that mirror the org chart instead of the problem
  - Too many modules — coordination cost > coupling cost
  - Premature extraction with no second consumer
  - Treating "microservices" as the answer to a question about modularity
related:
  - simplicity
  - clarity
  - multi-tenant-platform
---

## What it is

Modularity is **where you put the seams**. Good seams let one part of the system change without forcing a rewrite of the others. Bad seams force coordination on every change.

## Heuristics

- A module's interface should be smaller than the sum of what it hides
- Coupling that survives a rewrite is real coupling; the rest is noise
- "It's hard to test in isolation" is a load-bearing diagnostic, not a complaint
- If two modules always change together, they are one module

## Anti-signals

- Generic abstraction with one caller
- A module whose interface is "everything the implementation needs"
- Cross-module changes routine in every PR
- "We'll fix the boundary later" — you won't

## What good looks like

**Starter:** Refactor one unclear boundary; document what's now inside vs. outside.

**Strong:** Define and migrate to a clean boundary for a system with multiple consumers, including a deprecation path for the old shape.

**Staff+/Principal:** Set the modularity strategy across a domain — which seams exist, which don't, and why. Make boundaries a budgeted concern, not an emergent one.

## Questions to ask

- What's the smallest interface that satisfies the real callers?
- What hides behind this boundary, and what leaks through?
- If we re-implemented one side, what would break?
- Are we modularizing for change, or for ceremony?
