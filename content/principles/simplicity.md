---
name: Simplicity
slug: simplicity
category: engineering
horizon: short
summary: Fewer moving parts, fewer concepts, fewer accidental commitments. Earned through subtraction.
typical_artifacts:
  - Deletion-heavy PRs
  - '"What we are not building" sections in design docs'
  - Concept counts (modules, configs, abstractions) trending down
  - Decisions documented as "we chose the boring option because…"
common_pitfalls:
  - Generic abstractions designed for hypothetical futures
  - Configuration as a substitute for decision-making
  - '"Flexible" architectures whose flexibility is never exercised'
  - Confusing easy-to-write with easy-to-live-with
related:
  - clarity
  - modularity
  - tech-debt
---

## What it is

Simplicity is **the absence of accidental complexity**. The complexity inherent to the problem is fixed; everything else is a choice. Staff/Principal work is often about *removing* the accidental complexity that everyone else stopped noticing.

## Heuristics

- Three similar lines beat a premature abstraction
- A feature flag is debt; a config knob is debt; an extension point is debt
- Boring tech outperforms novel tech on most axes that matter
- The right number of services is often smaller than the current number

## Anti-signals

- "We might need this later" (you won't, and if you do, you'll need something different)
- Indirection layers with one implementation
- Frameworks built before patterns emerge
- Configuration that no production deployment ever changes from the default

## What good looks like

**Starter:** Delete a thing. A flag, a config option, a wrapper, a service. Ship the deletion.

**Strong:** Collapse two systems into one where the second exists for historical reasons; retire the predecessor.

**Staff+/Principal:** Drive a culture that treats deletion as first-class engineering. Make "what we are not building" a real artifact. Reward the rewrites that result in less code.

## Questions to ask

- What does this need to do, exactly — and nothing more?
- Which of these knobs has anyone ever turned?
- If we wrote this fresh today, would we add this layer?
- What gets deleted when this ships?
