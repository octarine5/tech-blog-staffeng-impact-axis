---
name: Efficiency
slug: efficiency
category: business
horizon: short
summary: Cost, latency, and throughput wins that bend the unit economics or make scarce resources go further.
typical_artifacts:
  - Cost-per-unit (request, user, GB, query) before/after
  - Latency percentile (p50/p95/p99) shifts at named load
  - Throughput / utilization curves
  - Capacity headroom regained
common_pitfalls:
  - Optimizing a system that's about to be replaced
  - Local win, global regression (one service cheaper, dependency burnt)
  - '"Efficiency" used to justify cuts that erase resilience headroom'
  - Premature optimization with no traffic shape evidence
related:
  - scalability
  - toil-reduction
  - observability
---

## What it is

Doing more with less along an axis the business actually pays for: **compute cost, request latency, throughput, energy, headcount per unit of output**. Efficiency work compounds because savings recur every billing cycle.

## How to recognize the opportunity

- A single workload is a top-5 line item on the cloud bill
- Latency at p95 is bad enough that it's now a sales or UX issue
- Capacity headroom is shrinking faster than growth justifies
- Hot path is doing work that no one downstream consumes

## Anti-signals

- The system is being deprecated in <6 months
- Savings projection requires aggressive load assumptions that don't match telemetry
- The optimization removes a safety margin you can't get back

## What good looks like

**Starter:** Profile one hot path, find the top contributor, ship a fix with measurable before/after.

**Strong:** Move the unit economics of a workload by 2–10x (cost per request, GB scanned per query, latency at p95) without regressing reliability. Establish ongoing perf budgets.

**Staff+/Principal:** Shift the efficiency frontier across multiple systems — a new pattern, a new primitive, a new framework — that other teams adopt. Make perf a first-class budget alongside reliability.

## Questions to ask

- What is the unit, and who pays for it?
- What's the theoretical floor for this workload?
- What stops *every* team from doing this, not just one?
- Where does the saved capacity get reinvested?

## Evidence patterns

- $ saved per month / per year (with finance sign-off where possible)
- Latency / throughput deltas at production load
- Capacity headroom regained as a multiple of pre-state
- Patterns adopted by N other teams
