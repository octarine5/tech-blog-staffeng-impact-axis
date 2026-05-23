---
name: Systematic Thinking
slug: systematic-thinking
category: depth
horizon: long
summary: The mental-models layer — decision frameworks, pre-mortems, second-order effects, reversible vs irreversible, options vs commitments. Reason about reasoning.
typical_artifacts:
  - Decision records (ADRs / DRs) with context, options, decision, consequences
  - Pre-mortems naming the top 5 failure modes before commit
  - Explicit framing of reversibility (one-way vs two-way door)
  - '"What would have to be true" memos that name the load-bearing assumptions'
common_pitfalls:
  - Confidence without an explicit calibration; "I think" used as armor
  - Treating two-way doors as one-way (slow, ceremonial)
  - Treating one-way doors as two-way (cavalier, irreversible damage)
  - Sunk-cost reasoning dressed up as "we've already invested"
  - Reaching for a framework as decoration rather than to constrain thinking
canon:
  - 'Thinking in Systems — Donella Meadows (loops, leverage, stocks/flows)'
  - 'Superforecasting — Tetlock (calibration, prediction discipline)'
  - 'Thinking, Fast and Slow — Kahneman (the bias atlas)'
  - 'How to Decide — Annie Duke; "Thinking in Bets" (decisions vs outcomes)'
  - 'Bezos shareholder letters — narrative memos, one-way / two-way doors, regret minimization'
  - 'Charlie Munger — multidisciplinary mental models, inversion'
related:
  - clarity
  - technical-communication
  - big-bets
  - tech-debt
---

## What it is

Systematic thinking is **the discipline of making reasoning legible** — to others and to your future self. The staff move is reaching decisions that can be audited, debated, and updated as facts change, instead of intuitions defended by status.

## Depth signals

- Decisions written down with the alternatives that lost and why
- Pre-mortems before commit, not just postmortems after failure
- Naming a decision as one-way or two-way explicitly, and matching ceremony to type
- Calibrated language: probabilities, ranges, and time horizons
- Inversion — "what would make this fail?" — applied routinely

## Anti-signals

- Decisions justified retroactively after the outcome is known
- "Strong opinions, weakly held" used as cover for changing them based on the loudest voice
- Process for its own sake — six-pagers about deciding the lunch order
- Reframing sunk cost as "consistency"

## Rubric

**Working bar:** Use ADRs / decision records on non-trivial choices; write at least one pre-mortem before commit.

**Strong bar:** Drive a team toward calibrated written decisions. Run pre-mortems and reversibility framing as standard practice.

**Staff+/Principal bar:** Set the decision culture for a domain. Make reasoning legible across orgs — narrative memos, named tradeoffs, kill criteria. Influence what the company chooses *not* to do.

## Questions to ask

- Is this a one-way or two-way door, and what ceremony does each deserve?
- What would have to be true for this to be right? Are those things true?
- What is my prior, and what evidence would actually update it?
- Who is the person most likely to be right and most likely to disagree?
- What are the second- and third-order effects? Where does the loop close?

## Evidence patterns

- Decision records that survive scrutiny months / years later
- Forecasts that were calibrated, not just confident
- Kills (the project we did not start; the option we preserved)
- Reasoning artifacts (memos, ADRs, pre-mortems) that other teams adopt as templates
