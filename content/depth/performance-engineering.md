---
name: Performance Engineering
slug: performance-engineering
category: depth
horizon: short
summary: Measure first, optimize the binding constraint, and understand the stack you are standing on — kernel, runtime, library, code. Numbers, not folklore.
typical_artifacts:
  - Flamegraphs, perf traces, USE / RED / Four Golden Signals dashboards
  - Microbenchmarks with statistical rigor (warmup, iterations, variance)
  - Latency budget by component with p50 / p95 / p99 / p99.9 attribution
  - Before / after with confidence intervals and methodology written down
common_pitfalls:
  - Optimizing average latency while the tail is what users feel
  - Microbenchmarks that don't reflect production allocation / cache behavior
  - '"Faster on my machine" without controlled methodology'
  - Premature optimization with no profile evidence
canon:
  - 'Systems Performance — Brendan Gregg (the practitioner''s bible)'
  - 'The USE Method, RED Method, Four Golden Signals — pick one and live in it'
  - 'Latency Numbers Every Programmer Should Know — Dean (memorize the orders of magnitude)'
  - 'The Tail at Scale — Dean and Barroso, CACM 2013'
  - 'High Performance Browser Networking — Ilya Grigorik (for web perf)'
related:
  - efficiency
  - observability
  - scalability
  - system-design
---

## What it is

Performance depth is **the ability to find the binding constraint and move it**, with measurement that holds up to scrutiny. The bar is reasoning across the stack — code, library, runtime, kernel, network, disk — and knowing where you are wrong without instruments.

## Depth signals

- Profiling fluency: flamegraphs, sampling vs instrumentation, tracing, eBPF
- Latency attribution by tier with p99/p99.9 awareness; the long tail dominates user pain
- Understanding GC, allocator, page cache, NUMA, SIMD when they matter
- Methodology that survives a peer review: warmup, isolation, statistical significance
- "I expected X and measured Y, so I changed my mind" — written down

## Anti-signals

- Comparing means without variance
- Optimization claims with no production-load A/B
- "It's faster in benchmarks" with no representative workload
- Ignoring queuing effects: utilization × concurrency, Little's Law, head-of-line

## Rubric

**Working bar:** Profile one hot path, find the top contributor, ship a measurable win with documented methodology.

**Strong bar:** Move the unit economics of a workload 2–10× by attacking the binding constraint; publish the methodology so others can reproduce.

**Staff+/Principal bar:** Establish perf as a budgeted, instrumented concern across systems. Lift the floor — patterns, libraries, profiling infrastructure — so other engineers do this work routinely.

## Questions to ask

- What's the workload, exactly, in production terms?
- Which percentile do users feel, and what's the tail's shape?
- Where is utilization × queue length hurting us — independent of CPU?
- Have I measured the same thing two different ways and gotten the same answer?
- What's the theoretical floor, and how close are we?

## Evidence patterns

- Latency / throughput deltas with statistical rigor
- Cost-per-unit improvements with finance attribution where possible
- Profiling capability adopted across teams
- Postmortems that cite specific perf signals as root cause
