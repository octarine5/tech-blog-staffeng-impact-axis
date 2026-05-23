---
name: Operational Excellence
slug: operational-excellence
category: depth
horizon: medium
summary: Running systems in production with rigor — SLOs, on-call, change management, incident response, capacity. The unsexy depth that defines senior engineering.
typical_artifacts:
  - SLOs and error budgets adopted, with explicit burn policy and freeze rules
  - Runbooks that are tested (or deleted) on a cadence, not just written
  - Incident response with named roles (IC, comms, scribe) and crisp timelines
  - Capacity model and pre-launch / pre-event readiness reviews
  - Postmortems that yield systemic, owned, dated action items
common_pitfalls:
  - '"More nines" without a budget — pretending users want 100%'
  - Runbook proliferation; nobody reads them at 3am
  - On-call rotations that page on causes instead of symptoms
  - Postmortems that name humans instead of systems
  - Change management that adds ceremony, not safety
canon:
  - 'Site Reliability Engineering — Google (the SRE book)'
  - 'The SRE Workbook — Google (practical follow-up)'
  - 'Implementing Service Level Objectives — Alex Hidalgo'
  - 'Seeking SRE — David Blank-Edelman (industry breadth)'
  - 'Charity Majors on observability and engineering culture (writings + talks)'
  - 'AWS / Cloudflare / GitHub public postmortems (read them; they''re free school)'
related:
  - safety
  - observability
  - toil-reduction
  - risk-reduction
---

## What it is

Operational excellence depth is **the discipline of running production well**, sustainably, by people who also still ship features. The bar is systems that fail gracefully, recover fast, and improve from every incident — without burning out the humans on call.

## Depth signals

- SLOs that map to user pain, error budgets actually enforced (freezes when burning, ship when healthy)
- On-call rotations sized for sustainability; toil tracked as a leading indicator
- Incident response with structure: clear IC, written timelines, public postmortems
- Pre-launch / pre-event readiness reviews catching the failures that would have happened
- Change management that scales: progressive rollout, fast rollback, kill switches

## Anti-signals

- SLOs published but never enforced
- On-call as hazing — assigned to whoever is newest, ignored by seniors
- "Hero" culture rewarded — the person who fixed it at 3am, not the system that did not break
- Postmortems that conclude with "be more careful"

## Rubric

**Working bar:** Own a service in production with SLOs, on-call hygiene, and postmortems that produce real follow-up.

**Strong bar:** Drive operational maturity for a team — readiness reviews, error-budget policy, incident-response training. Reduce on-call burden and incident rate measurably.

**Staff+/Principal bar:** Set the operational standard for a domain. SLO conventions, IR roles, change-management primitives, on-call sustainability. Improve operational reality without adding ceremony.

## Questions to ask

- What SLO would the user agree maps to their experience?
- Is the error budget driving real shipping / freezing decisions?
- What does our on-call experience look like — and is it sustainable?
- When was this runbook last exercised? If never, why does it exist?
- What systemic change came out of the last incident?

## Evidence patterns

- SLO compliance trends; error budget burn correlated with action
- Reduced on-call page volume, especially out-of-hours
- MTTD / MTTR shrinking over quarters
- Postmortem action items closing on time
- Improved on-call satisfaction in surveys
