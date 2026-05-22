---
name: Toil Reduction
slug: toil-reduction
category: business
horizon: short
summary: Eliminate manual, repetitive, low-judgement work — reclaim engineer-hours and reduce error-prone human steps.
typical_artifacts:
  - Toil inventory (task × frequency × hours × who)
  - Before/after operator hours
  - Reduction in on-call pages / manual interventions
  - Removed runbooks (the best runbook is a deleted one)
common_pitfalls:
  - Automating bad processes instead of removing them
  - Automation that requires more babysitting than the manual step
  - Hiding toil behind a ticket queue rather than killing it
  - '"Just write a script" — scripts decay; deletions don''t'
related:
  - efficiency
  - observability
  - safety
---

## What it is

Toil is work that is **manual, repetitive, automatable, tactical, devoid of enduring value, and scales linearly with growth** (Google SRE definition, still the best one). The win is reclaimed engineering time *and* reduced human-error blast radius.

## How to recognize the opportunity

- The same Jira/Linear ticket title appears every week
- An on-call rotation spends >25% of its time on a small set of recurring causes
- A "weekly process" exists that one specific human owns
- Releases require a checklist longer than five items

## Anti-signals

- The task happens 3 times a year — automation will rot before it pays off
- The task requires judgement that's expensive to encode
- The underlying need will disappear in <2 quarters

## What good looks like

**Starter:** Identify a top-3 toil item on your team, automate or eliminate it, and measure hours saved per week.

**Strong:** Drive a toil audit across the org, prioritize by hours × frequency × risk, and ship eliminations in a quarter. Track toil % per team as a leading indicator.

**Staff+/Principal:** Change the underlying systems so the toil class can't recur — replace the brittle process, not just paper over it. Embed toil budgets in team OKRs.

## Questions to ask

- Can we delete this work entirely instead of automating it?
- What is the failure rate of the human step today?
- What does the automation cost over its lifetime vs. the manual cost?
- Who owns the automation when the original author leaves?

## Evidence patterns

- Engineer-hours per week reclaimed
- Page volume / manual intervention rate dropped
- Number of runbooks retired (not added)
- Toil % below an org target sustained over quarters
