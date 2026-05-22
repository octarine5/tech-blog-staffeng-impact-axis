---
name: Clarity
slug: clarity
category: engineering
horizon: short
summary: Code, docs, and decisions a reasonable engineer can pick up cold and act on. Clarity compounds; obscurity taxes every future change.
typical_artifacts:
  - ADRs (Architecture Decision Records) with context, options, decision, consequences
  - Naming that survives a code review without explanation
  - Short, evergreen READMEs and runbooks (deleted-on-fix preferred)
  - PR descriptions that are the source of truth, not the diff
common_pitfalls:
  - Cleverness mistaken for elegance
  - Docs that describe the code rather than the why
  - Implicit invariants the next maintainer can't see
  - Comments that explain *what*, never *why*
related:
  - simplicity
  - modularity
---

## What it is

Clarity is **the ratio of intent to surface area**. Clear systems let new contributors get to a correct change quickly. Unclear systems are correct *only because the original author is still around*.

## Heuristics

- The name of a thing should make the call site read like a sentence
- A reader should not need to load the implementation to predict the behavior
- Document the *why*; the *what* lives in the code
- Prefer one obvious way to do a thing over three flexible ways

## Anti-signals

- "It's obvious once you understand the system" is a complaint, not a defense
- Long-lived TODO/FIXME comments
- Wrapper layers whose only purpose is to rename concepts
- "We need a 1:1 to explain this PR"

## What good looks like

**Starter:** Rewrite one confusing function or doc until a peer can use it without asking.

**Strong:** Establish clarity norms for a team — ADR template, naming conventions, doc lifecycle. Measurable reduction in onboarding-question volume.

**Staff+/Principal:** Drive the engineering culture toward writing-as-thinking. Promote the discipline of writing the explanation *before* the code, and the post-mortem *as* the artifact.

## Questions to ask

- Can a new engineer make this change correctly without a synchronous conversation?
- What's encoded in the naming, and what still needs a comment?
- Is this doc still true? Will it still be true in 6 months?
- What invariant should I have to violate to break this system?
