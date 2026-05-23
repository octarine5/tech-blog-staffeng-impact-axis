---
name: Data Systems
slug: data-systems
category: depth
horizon: medium
summary: Storage, query, transactions, replication, OLTP vs OLAP. Knowing which engine fits which problem and why, down to the access pattern and the consistency it can provide.
typical_artifacts:
  - Schema design with access-pattern justification and read/write ratio
  - Query plans inspected, indexes chosen with rationale, not by hope
  - Isolation level chosen explicitly, with anomalies considered
  - Migration plan for schema or storage engine change (online, reversible)
common_pitfalls:
  - One database for everything (or a different database for every team)
  - Indexes added until queries are fast; never removed
  - '"We need NoSQL" without an access-pattern analysis'
  - Transactions assumed to provide guarantees they don't at the chosen isolation
canon:
  - 'Designing Data-Intensive Applications — Kleppmann (Parts I + III)'
  - 'Readings in Database Systems — Bailis / Hellerstein / Stonebraker (the Red Book)'
  - 'A Critique of ANSI SQL Isolation Levels — Berenson et al.'
  - 'The Spanner paper — Corbett et al., OSDI 2012'
  - 'The Snowflake architecture paper — Dageville et al., SIGMOD 2016'
  - 'The Log: What every software engineer should know — Jay Kreps'
related:
  - system-design
  - distributed-systems
  - performance-engineering
  - bi-improvements
---

## What it is

Data-systems depth is **knowing what the storage engine actually guarantees**, what its access patterns reward, and what it will do to your tail latency under contention. Industry bar is matching engines to access patterns deliberately, with isolation and durability stated as choices.

## Depth signals

- Picking row vs columnar vs KV vs document by the workload, not by familiarity
- Indexes designed for the query plan, with cardinality and selectivity in mind
- Isolation level chosen with the specific anomalies (write skew, phantom reads) in mind
- Replication topology and read-after-write semantics handled, not implicit
- Schema evolution rituals: backfill, dual-write, expand-then-contract migrations

## Anti-signals

- Schema designed "to be flexible" — every column nullable, every row a soup
- N+1 queries surviving code review
- ORM treated as a substitute for understanding the database
- "It'll be fine at scale" with no read/write ratio in mind

## Rubric

**Working bar:** Design a schema and access plan for a real workload; defend the engine choice and isolation level.

**Strong bar:** Run a schema or storage engine migration end-to-end without downtime; document the dual-write / cutover plan.

**Staff+/Principal bar:** Own the data-architecture story for a domain. Decide which engines exist, which are deprecated, and how data flows between OLTP and analytical estates.

## Questions to ask

- What's the read/write ratio, and at what cardinality?
- What anomalies does our isolation level permit, and which do we care about?
- Where does the index help, and where is it dead weight?
- What's our schema-evolution ritual when this needs to change?
- If reads go to a replica, what's the staleness, and who tolerates it?

## Evidence patterns

- Query latency / throughput at named percentiles
- Storage cost per useful unit (per query, per user, per row)
- Successful zero-downtime migrations
- Incidents prevented by isolation / replication choices
