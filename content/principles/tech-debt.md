---
name: Tech Debt
slug: tech-debt
category: engineering
horizon: medium
summary: Manage debt as a deliberate financial instrument — taken on for leverage, paid down on a schedule, defaulted on only by choice.
typical_artifacts:
  - Debt register (item × interest rate × principal × payoff trigger)
  - Quarterly paydown allocation (e.g., 15–20% of capacity)
  - '"Default conditions" — what makes us decide to keep the debt forever'
  - Strangler-fig / migration plans with kill-switch dates
common_pitfalls:
  - '"Tech debt" used as a synonym for "code I don''t like"'
  - All-or-nothing rewrites instead of incremental paydown
  - Paying down low-interest debt while ignoring high-interest items
  - Taking on debt with no record, so future engineers can't price it
related:
  - simplicity
  - modularity
  - safety
---

## What it is

Tech debt is a **deliberate shortcut that owes interest** — every future change pays a tax until the debt is retired. Mature teams take on debt on purpose, name it explicitly, and pay it down before the interest exceeds the principal.

## Heuristics

- The interest rate matters more than the principal. A small, hot-path debt costs more than a large debt in dead code.
- "We'll fix this later" is debt without a record; record it or refuse to take it on
- The cheapest time to pay debt is right before the next change in that area
- Some debt should be defaulted on — written off and lived with — and that's a choice, not an accident

## Anti-signals

- Rewrite proposals with no migration story
- Paydown work that improves aesthetics but not change-velocity
- Debt "tracked" in a wiki no one reads
- "Pay it all down this quarter" — debt is structural, not seasonal

## What good looks like

**Starter:** Identify one high-interest debt item touching your team's hot path; pay it down and document the velocity delta.

**Strong:** Run a debt register for a system, prioritize by interest × frequency × blast-radius, sustain a paydown allocation.

**Staff+/Principal:** Make debt a budgeted, governed instrument across the org. Track interest paid (engineering hours lost) and frame paydown work in business terms (velocity, reliability, risk).

## Questions to ask

- What is the interest rate (hours per change × changes per month)?
- Is this debt on the hot path or in dead code?
- What enables us to default on it — what would we accept living with?
- What's the smallest paydown that retires the highest-interest portion?
