---
name: Customer Experience & Engagement
slug: customer-experience
category: business
horizon: medium
summary: Latency, reliability, polish, and product hygiene that move user-perceived quality — retention, NPS, support volume, CSAT.
typical_artifacts:
  - User-perceived latency (TTFB, INP, route transitions) at p75/p95
  - Error budget burn for user-facing journeys
  - Support ticket categories trending down post-fix
  - NPS / CSAT / retention deltas for the affected cohort
common_pitfalls:
  - Optimizing backend metrics that users can't feel
  - Confusing feature breadth with experience quality
  - Shipping an "improvement" without a before measurement
  - Ignoring the long tail (p99, slow regions, slow devices)
related:
  - efficiency
  - safety
  - revenue-enablement
---

## What it is

The user-felt quality of the product: **how fast it feels, how often it breaks, how confusing it is, how much support load it generates**. CX work shows up in retention curves and support volume long before it shows in feature reviews.

## How to recognize the opportunity

- A core journey has p95 latency that's user-visible (>1s for interaction, >3s for page load)
- A single bug class drives a top-5 support category
- Error rates are budget-blowing for the most-trafficked routes
- "Death by paper cuts" — many small issues no team owns

## Anti-signals

- The metric being improved doesn't correlate with retention or support
- The "improvement" is invisible to the segment that uses the product
- Backend perf wins that the frontend then erases

## What good looks like

**Starter:** Pick one critical user journey, instrument it, and ship a measurable p95 latency or error-rate fix.

**Strong:** Run a sustained quality program for a product surface — perf budgets, error budgets, polish backlog. Visibly move retention or CSAT.

**Staff+/Principal:** Establish CX as a first-class engineering investment with budgets, on-call, and exec visibility. Drive cross-team work where the experience crosses team boundaries.

## Questions to ask

- Which user journey, on which device/region, are we measuring?
- What's the gap between p50 and p95, and who lives in that tail?
- What support tickets disappear if this ships?
- Are we changing a metric the user feels, or one only we see?

## Evidence patterns

- p75/p95 user-perceived latency improvements
- Support ticket category volumes (with category sign-off)
- Retention / CSAT / NPS deltas
- Reduced regression rate on shipped surfaces
