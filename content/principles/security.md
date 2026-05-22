---
name: Security
slug: security
category: engineering
horizon: medium
summary: Reduce attack surface, contain blast radius, make secure the default. Threats are inevitable; their success doesn't have to be.
typical_artifacts:
  - Threat model (assets, actors, attack paths, mitigations)
  - Auth/AuthZ model with least-privilege defaults
  - Secrets management, key rotation, audit logging
  - Pen-test / red-team results and remediation tracking
common_pitfalls:
  - Security as a gate at the end instead of a property of the design
  - Allowlists that drift into "deny rarely"
  - Secrets that have always existed but are no longer needed
  - Compliance-driven controls that look secure but aren't
related:
  - safety
  - risk-reduction
  - clarity
---

## What it is

Security is **the property that adversarial inputs don't compromise the system's invariants**. The mature posture is layered: small attack surface, least privilege by default, blast-radius containment, fast detection, practiced response.

## Heuristics

- Make the secure path the easy path
- Authentication ≠ authorization; both need explicit invariants
- The principle of least privilege requires a process for revoking, not just granting
- A compromised credential is a question of *when*; design for rotation
- Defense-in-depth is real; security theater is not

## Anti-signals

- Long-lived credentials with no rotation policy
- "Internal-only" used as an auth model
- Audit log that exists but no one reads
- Threat model that hasn't been updated since the system shipped

## What good looks like

**Starter:** Threat model one feature you're about to ship; close one finding before launch.

**Strong:** Run a threat-modeling cadence for a domain; reduce attack surface measurably (services exposed, privileges granted, secrets in use).

**Staff+/Principal:** Set the security architecture for a domain — authn/authz primitives, secret handling, audit. Drive cross-team migrations to safer defaults. Influence what the company is willing to expose.

## Questions to ask

- What's the asset, who wants it, and how would they get it?
- What's the least privilege that lets this work?
- What's the blast radius if this credential leaks today?
- What detects abuse — and how soon?
