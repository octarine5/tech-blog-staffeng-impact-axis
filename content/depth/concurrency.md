---
name: Concurrency & Asynchrony
slug: concurrency
category: depth
horizon: medium
summary: Correctness under interleaving and parallel execution — memory ordering, atomicity, locks, lock-free, async runtimes, structured concurrency.
typical_artifacts:
  - Documented invariants and the locks / atomics that protect them
  - Race-condition / TLA+ / model-checker analysis for non-trivial coordination
  - Backpressure design end-to-end (not just per-service)
  - 'Async-runtime fluency: what blocks the executor, what doesn''t'
common_pitfalls:
  - '"It worked on my machine" — single-threaded reasoning about multi-threaded code'
  - Locks held across I/O or async boundaries
  - Channels / queues without bounded capacity or drop policy
  - Async/await sprinkled until tests pass, no execution model in mind
canon:
  - 'Java Concurrency in Practice — Goetz (still the clearest mental model)'
  - 'The Art of Multiprocessor Programming — Herlihy & Shavit'
  - 'The Rust async book + Tokio docs (modern async runtimes)'
  - 'C++ memory model — Sutter / Boehm (acquire/release/seq_cst)'
  - 'Structured Concurrency — Nathaniel J. Smith (Trio essay)'
related:
  - distributed-systems
  - performance-engineering
  - safety
---

## What it is

Concurrency depth is **reasoning about all the interleavings, not the one you tested**. It is knowing what is atomic, what is visible, what blocks, and what gets dropped — at the language, runtime, and OS level.

## Depth signals

- Naming the invariant being protected before reaching for a lock
- Knowing the cost of context switches, contention, false sharing on hot paths
- Async runtime literacy: cooperative vs preemptive, blocking calls, runtime starvation
- Backpressure as a design property, not an afterthought
- Reaching for model checkers (TLA+, Alloy) when the protocol warrants

## Anti-signals

- "Just add a mutex" without naming what it protects
- Unbounded queues / channels in production
- Spawning tasks without a shutdown / cancellation story
- Mixing blocking and async APIs in a single runtime

## Rubric

**Working bar:** Build a non-trivial concurrent component with named invariants, bounded resources, and a clean shutdown path.

**Strong bar:** Diagnose and fix a real concurrency bug with reproduction and a regression test; document the failure mode.

**Staff+/Principal bar:** Set concurrency patterns for a domain — runtime choice, async/blocking discipline, backpressure, structured concurrency conventions. Reduce a class of race bugs by design.

## Questions to ask

- What invariant am I protecting, and what would violate it?
- What runs cooperatively, and what blocks the runtime?
- What happens when the queue is full — drop, block, or backpressure upstream?
- How does this shut down cleanly under cancellation?
- Could a model checker catch what review can't?

## Evidence patterns

- Concurrency bug classes that stopped recurring
- Backpressure preventing cascading failure under spike
- Runtime utilization improvements without correctness regressions
- Patterns adopted across teams (cancellation, shutdown, bounded queues)
