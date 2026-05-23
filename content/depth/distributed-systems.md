---
name: Distributed Systems
slug: distributed-systems
category: depth
horizon: medium
summary: Reasoning rigorously about partial failure, consistency, coordination, and time. The bar is being correct under interleavings and partitions you will not see in dev.
typical_artifacts:
  - Consistency model written down (linearizable, sequential, causal, eventual — with the actual guarantees)
  - Idempotency design, exactly-once semantics analysis, replay tolerance
  - Failure-injection / chaos / Jepsen-style test results
  - Timeout, retry, and deadline budgets propagated end-to-end
common_pitfalls:
  - Assuming reliable networks, clocks, or order
  - Retries without idempotency keys; exponential backoff without jitter
  - '"Exactly-once" claimed without examining the failure modes'
  - Coordination added where eventual would do; eventual chosen where coordination was required
canon:
  - 'Time, Clocks, and the Ordering of Events — Lamport (foundational)'
  - 'The Eight Fallacies of Distributed Computing — Peter Deutsch (still true)'
  - 'CAP and PACELC — Brewer / Abadi'
  - 'Jepsen analyses — Kyle Kingsbury (read at least three different systems)'
  - 'Designing Data-Intensive Applications — Kleppmann (Chapters 5–9)'
  - 'There Is No Now — Justin Sheehy (clocks, ACM Queue)'
related:
  - system-design
  - data-systems
  - safety
  - concurrency
---

## What it is

Distributed systems depth is **knowing what the network and the clock will do to your invariants**. It is the discipline of being explicit about consistency guarantees, ordering, idempotency, and the failure modes that follow from physical reality (partitions, clock skew, partial failure).

## Depth signals

- Consistency model named and justified for each write path
- Idempotency keys and deduplication windows designed, not aspirational
- Timeout and deadline budgets traced from edge → all downstream calls
- Quorum / replication factor / leader-election semantics understood, not just configured
- Knowledge of when CRDTs, vector clocks, or consensus actually pays for itself

## Anti-signals

- "It's eventually consistent" used to wave away undefined behavior
- Retry storms in postmortems because backoff was missing or shared
- "We didn't expect a partition" — partitions are weather, not a surprise
- Cross-service transactions implemented without a clear coordinator

## Rubric

**Working bar:** Build a service that is correct under retries, duplicates, reorderings, and partial failure for one critical path.

**Strong bar:** Choose and defend a consistency / coordination model for a multi-region or high-fan-out system; run failure-injection tests that prove the choice.

**Staff+/Principal bar:** Define the consistency contract for a domain. Establish the patterns (idempotency keys, deadline propagation, isolation strategies) other teams adopt. Prevent classes of bugs, not instances.

## Questions to ask

- What's the consistency guarantee, in adversarial terms, not marketing terms?
- What happens if this call succeeds on the server but the client times out?
- Where do clocks influence correctness — and what's the skew bound?
- Which operations are idempotent, and what's the dedup window?
- If the network partitions for 30 seconds, what becomes wrong?

## Evidence patterns

- Postmortems that cite distributed-systems reasoning, not "weird flake"
- Failure-injection tests that exercise the model in CI
- Reduced retry-storm / split-brain / duplicate-processing incidents
- Patterns adopted across teams (idempotency, deadline propagation, etc.)
