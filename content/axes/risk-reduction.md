---
name: Risk Reduction
slug: risk-reduction
category: business
horizon: medium
summary: Lower the probability and blast radius of bad outcomes — incidents, breaches, compliance gaps, regulatory exposure.
typical_artifacts:
  - Risk register with named owners and review cadence
  - Incident class trends (frequency × severity × blast radius)
  - Compliance attestation deltas (SOC2, ISO, FedRAMP, HIPAA, GDPR)
  - Pre-mortems and tabletop exercise outcomes
common_pitfalls:
  - 'Theater: controls that look good in audits but don''t change real behavior'
  - Treating compliance as the goal instead of the floor
  - Risk work that creates new single points of failure
  - '"Defense in depth" used to justify infinite scope'
related:
  - safety
  - security
  - toil-reduction
---

## What it is

Engineering whose payoff is **the bad thing that didn't happen**. Hard to attribute, easy to underfund — which is why doing it well is high-leverage. Includes reliability, security, privacy, compliance, and operational resilience.

## How to recognize the opportunity

- An incident class keeps recurring with different proximate causes but the same systemic root
- A compliance gap is blocking a buying motion
- A single human, system, or vendor is a quietly load-bearing dependency
- The blast radius of a plausible failure is the whole platform

## Anti-signals

- The "risk" is hypothetical with no path to occurrence
- The mitigation cost dwarfs the realistic loss
- The work duplicates an existing control without measuring its efficacy

## What good looks like

**Starter:** Take one incident class, do a real root-cause analysis, and ship a systemic fix that eliminates a category, not an instance.

**Strong:** Run a sustained reliability or security program — error budgets, blast-radius reduction, threat modeling cadence. Move incident frequency or severity by a measurable amount.

**Staff+/Principal:** Own the risk posture for a domain. Drive the work that makes new failure modes *uninteresting* (small blast radius, fast detection, easy mitigation). Influence what the company is willing to bet on.

## Questions to ask

- What is the realistic worst case, and what's our exposure?
- What's the probability × severity × blast-radius product?
- Are we reducing the *class* or one instance?
- What new risk does this control introduce?

## Evidence patterns

- Incident frequency / severity / mean-time-to-recover trends
- Blast-radius reductions (number of users / tenants affected by a plausible failure)
- Compliance attestations achieved
- Insurance / audit findings closed
