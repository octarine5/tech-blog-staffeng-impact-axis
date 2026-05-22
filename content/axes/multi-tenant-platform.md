---
name: Multi-Tenant Platformization
slug: multi-tenant-platform
category: business
horizon: long
summary: Turn N team-specific stacks into one platform that serves many tenants — internal teams, customers, or both — with isolation, self-serve, and shared invariants.
typical_artifacts:
  - Tenant model doc (what is a tenant, what is isolated, what is shared)
  - Self-serve onboarding flow with measured TTHW (time to hello world)
  - Per-tenant SLO and noisy-neighbor protection design
  - Migration plan from existing stacks with adoption commitments
common_pitfalls:
  - Building the platform before validating with 2+ pilot tenants
  - Generic when it should be opinionated; opinionated when it should be generic
  - No path off the platform → no one trusts moving on
  - Conflating "shared library" with "platform"
related:
  - big-bets
  - safety
  - modularity
---

## What it is

A platform exists when **teams self-serve a capability without the platform team in the loop**, with guarantees on isolation, performance, and evolution. Platformization is the act of converting team-specific or product-specific solutions into a shared primitive.

## How to recognize the opportunity

- Three or more teams have built the same capability with subtle differences
- A shared concern (auth, data plane, billing, deploy) is reimplemented per product
- Onboarding a new customer or team takes weeks of bespoke work
- A class of incident keeps repeating across teams because each owns isolation themselves

## Anti-signals

- Only one real consumer; the second is hypothetical
- The "platform" needs custom code per tenant — that's not a platform, it's a fork farm
- The team can't articulate what they will *not* support

## What good looks like

**Starter:** Pull a single capability out of one product into a shared module that one other team adopts.

**Strong:** Run a real multi-tenant platform with self-serve onboarding, per-tenant SLOs, and a published roadmap. 5+ tenants in production.

**Staff+/Principal:** Define the tenant model and isolation guarantees, drive cross-org migration, sunset the predecessor stacks, and own the long-term platform contract (deprecation policy, support model, charge-back).

## Questions to ask

- What is a tenant in this platform, exactly?
- What's isolated (data, compute, identity, blast radius) and what's shared?
- How does a new tenant onboard themselves? What's the TTHW today vs. target?
- What is the exit path for a tenant who outgrows the platform?
- What stops noisy neighbors from breaking SLOs for everyone?

## Evidence patterns

- Number of tenants onboarded; time-to-onboard trend
- Engineering hours saved per tenant (pre/post platform)
- Reduction in cross-tenant blast radius incidents
- Predecessor stacks retired
