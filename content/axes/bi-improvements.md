---
name: Business Intelligence Improvements
slug: bi-improvements
category: business
horizon: medium
summary: Make the company decide faster and better — data quality, latency, accessibility, and trust in analytics.
typical_artifacts:
  - Decision-latency before/after (hours/days to answer a class of question)
  - Data-quality SLOs (freshness, completeness, lineage coverage)
  - Self-serve adoption metrics (DAU on dashboards/notebooks, ad-hoc query share)
  - Killed reports / retired pipelines list
common_pitfalls:
  - Building a "platform" with no first customer
  - Solving the data engineer's problem, not the decision-maker's
  - Adding tools instead of removing duplicate sources of truth
  - Treating "more dashboards" as success
related:
  - efficiency
  - toil-reduction
---

## What it is

Engineering that **shortens the loop from question to confident decision**. The metric is not pipelines built — it's *time to a trusted answer* for a class of question that matters to the business.

## How to recognize the opportunity

- Execs make the same recurring decision with stale or contested data
- Two teams report different numbers for the same metric in the same week
- A common question takes >24h because someone has to write a one-off query
- Analytics infra costs grow faster than usage value

## Anti-signals

- The proposal is "let's adopt $TOOL" without a target decision class
- The "users" are exclusively other data engineers
- Existing dashboards aren't being used and the answer is "build more"

## What good looks like

**Starter:** Take one decision class (e.g., weekly retention review), find the bottleneck, and shave it from days to hours.

**Strong:** Establish a metric layer or semantic layer that collapses N conflicting definitions into one. Retire the reports it replaces.

**Staff+/Principal:** Own the data-product strategy. Make data a product with SLOs, on-call, and clear customers. Drive the org from "we have data" to "we decide with it."

## Questions to ask

- What decision is this making faster, and who makes it?
- What does the question-to-answer latency look like today?
- What would we *stop* producing if this works?
- How will we know the new number is the canonical one?

## Evidence patterns

- Decision latency reduction for named decision classes
- Number of conflicting metrics collapsed
- Reduction in ad-hoc analyst toil
- Trust signal: re-asks of the same question dropped
