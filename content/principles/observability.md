---
name: Observability
slug: observability
category: engineering
horizon: short
summary: Make the system explain itself. You should be able to ask new questions of production without shipping new code.
typical_artifacts:
  - Service-level dashboards aligned to SLOs (not vanity metrics)
  - Structured, high-cardinality logs and traces with stable IDs
  - Alert taxonomy with playbook links and false-positive rates
  - Postmortems that cite specific signals as the source of truth
common_pitfalls:
  - More dashboards, fewer answers
  - Logs as a substitute for traces (or vice versa) — they answer different questions
  - High-cardinality cost not budgeted, so sampling defeats the point
  - Alerts that page humans for things humans can't act on
related:
  - safety
  - toil-reduction
  - efficiency
---

## What it is

Observability is **the ability to debug a system you've never seen before, from outside it**. Metrics tell you something is wrong; traces tell you where; logs tell you why; profiles tell you how much.

## Heuristics

- Cardinality is power; budget for it
- A new alert needs a documented response — or it's noise
- "Can you check the logs" is a smell; the dashboard should already show it
- Instrument the boundary, not the implementation

## Anti-signals

- "We'll add logging when we need to debug" — by then it's too late
- Alerting on causes (CPU, memory) instead of symptoms (latency, error rate)
- A dashboard no one looks at without an incident
- Vendor lock-in chosen before query patterns are known

## What good looks like

**Starter:** Add structured tracing to one critical path; close a bug that was previously hard to reproduce.

**Strong:** Establish SLOs, error budgets, and a documented alert taxonomy for a service or product. Drive false-positive rate down by measurable amount.

**Staff+/Principal:** Set observability standards across the org — semantic conventions, sampling policy, cardinality budgets, on-call ergonomics. Reduce MTTD and MTTR as a sustained program.

## Questions to ask

- Can I answer a *new* question about prod without deploying code?
- What's our MTTD vs. MTTR, and where's the bottleneck?
- Are we alerting on symptoms or causes?
- How much of our observability spend is buying answers vs. storage?
