---
name: Scalability
slug: scalability
category: engineering
horizon: medium
summary: The system holds its shape as load, data, and users grow. Scale the bottleneck, not everything; know what you are scaling and why.
typical_artifacts:
  - Load model (RPS, data volume, fan-out, p95/p99 targets)
  - Bottleneck analysis with measured headroom per dimension
  - Capacity planning model with growth assumptions
  - Backpressure / throttling / quota design
common_pitfalls:
  - Scaling everything because one thing was slow
  - Optimizing for a load shape that won't happen
  - '"Webscale" anxiety driving complexity that the traffic doesn''t justify'
  - Mistaking horizontal scalability for actually scaling
related:
  - efficiency
  - safety
  - observability
---

## What it is

Scalability is **how the system behaves as the inputs grow** — load, data volume, tenants, geographies. Not all dimensions matter equally; the staff move is identifying which ones do and engineering for them specifically.

## Heuristics

- Measure first; optimize the actual bottleneck
- Vertical scaling solves more problems than people admit
- Sharding is a one-way door — make it deliberately
- Backpressure beats best-effort everywhere
- The next 10x and the next 100x are different systems

## Anti-signals

- Capacity decisions made from intuition, not load tests
- "We'll figure it out when we get there" for known growth curves
- Premature distributed-systems complexity
- Scaling stories that don't say *which axis* (load, data, tenants, regions)

## What good looks like

**Starter:** Load-test one hot path, identify the binding constraint, ship a targeted fix.

**Strong:** Build the capacity model for a system, document the path to the next 10x, ship backpressure + isolation that holds the line under spikes.

**Staff+/Principal:** Set the scale architecture for a domain. Pick which growth dimensions the system commits to and which it explicitly does not. Make capacity a budgeted, forecasted line item.

## Questions to ask

- Which dimension grows fastest, and what breaks first?
- What's the headroom on each axis at today's load?
- Where does the system degrade gracefully vs. cliff-edge?
- What's the next bottleneck after the current one?
