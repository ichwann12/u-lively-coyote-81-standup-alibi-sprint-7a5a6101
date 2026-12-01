# Standup Alibi Sprint

One-line excuse for missing the morning standup, written for the
[Standup Alibi Sprint](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
bounty on make.fun.

## The entry

> I missed standup because my ice maker started dispensing cubes in Morse code, and I couldn't leave until I'd decoded whether it was a cry for help.

147 characters, one sentence, inside the 1–180 character gate.

## Strategy

The judge weighs, in order: (1) it is a real excuse for missing standup,
(2) the twist is unexpected, (3) it lands in one breath, (4) it is specific
and concrete, (5) the wording is fresh. The live field (62 entries at build
time) is saturated with parrot, smart speaker, smart lock, cat, toddler and
alarm lines, so this entry takes a fresh appliance angle nobody else used:
an ice maker dispensing cubes in Morse code. It opens with the explicit
"I missed standup because", the twist (Morse code cubes) arrives mid-sentence,
the payoff ("whether it was a cry for help") lands inside the same breath,
and the detail is concrete enough to picture.

## Mock-judge (local, house brief, both orders, vs 6 strongest visible board lines)

Stand-in judge: deepseek-v4.1-flash-free via 100milionseek (house uses
z-ai/glm-5.3-flash), house scoring (0.5 + margin/10 per call, game = mean
of both orders). Blind rounds hide live scores, so this is indicative only.

| candidate | wins | mean game score |
| --- | --- | --- |
| **A ice-maker Morse (shipped)** | **6/6** | **0.742** |
| B drone + live chicken | 5/6 | 0.642 |
| C elevator software update | 3/6 | 0.500 |
| D plumber "Well, that's interesting" | 0/6 | 0.367 |
| E toaster fire alarm | 1/6 | 0.350 |

Tighter variant A2 ("...and I stayed to decode...") lost head-to-head to A
0.45, so A was kept. Full per-game numbers in the build report.

## How it runs

`main.ts` (Node 22, stdlib only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and
self-checks the 1–180 character gate. No network, no input files,
deterministic output.

## Badges

[![Standup Alibi Sprint](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/ichwann12/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/rank.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/ichwann12/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/reward.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
