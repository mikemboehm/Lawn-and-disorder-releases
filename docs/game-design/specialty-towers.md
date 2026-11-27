# Lawn & Disorder — Specialty Towers

**Status:** Approved gameplay concepts; provisional statistics and economy. **Implementation:** Future release, not authorized for immediate development.

## Design principles
- Specialty towers unlock permanently with **Shiny Nickels** and are then purchased and upgraded with ordinary in-match cash.
- Purchase/upgrade costs should be about **2–3× comparable standard towers**, targeting **2.5×**, subject to comparison with actual standard-tower prices and wave income.
- High upfront cost creates a choice: save cash and deploy fewer early defenses, or buy specialty towers later as income rises.
- Each tower has five levels (purchase plus four upgrades). Costs increase at every level.
- All specialty towers use existing weapon placement pads.

## Gnome Guard — Reliable damage
Slingshot fires marbles at single targets. No stun. At level 4, every fourth shot also fires a marble at another intruder; at level 5, every third shot does so.

| Level | Damage per shot | Range (provisional units) | Shots/sec | Cash cost for this level |
|---|---:|---:|---:|---:|
| 1 (purchase) | 12 | 150 | 1.0 | $350 |
| 2 | 17 | 165 | 1.2 | $450 |
| 3 | 23 | 180 | 1.4 | $650 |
| 4 | 30 | 195 | 1.6 | $900 |
| 5 | 38 | 210 | 1.8 | $1,250 |

**Permanent unlock:** 100 Shiny Nickels.

## Flamingo Fury — Wing damage and occasional stunning peck
Close-range wing swipes deal damage. A peck replaces a wing attack with the same damage and applies a short stun. Peck probability and stun duration increase modestly with upgrades. Proposed range: 125 game units; attack speed: 1.5 attacks/sec.

| Level | Damage per attack | Peck chance | Peck stun duration | Cash cost for this level |
|---|---:|---:|---:|---:|
| 1 (purchase) | 10 | 25% | 0.5 s | $450 |
| 2 | 15 | 25% | 0.5 s | $600 |
| 3 | 20 | 30% | 0.55 s | $850 |
| 4 | 27 | 30% | 0.6 s | $1,200 |
| 5 | 35 | 35% | 0.7 s | $1,650 |

**Permanent unlock:** 150 Shiny Nickels.

## Scarecrow — Small-area crowd control, no damage
Slows **every intruder inside its radius** at once. Aura remains smaller than other specialty towers' attack ranges even at level 5. From level 3, each intruder inside the aura has a chance to be stunned for 0.5 seconds, checked once every 3 seconds per intruder. Scarecrow deals **zero damage** at every level.

| Level | Movement slow | Aura radius (provisional units) | Stun chance per check | Cash cost for this level |
|---|---:|---:|---:|---:|
| 1 (purchase) | 15% | 65 | 0% | $500 |
| 2 | 25% | 75 | 0% | $700 |
| 3 | 35% | 85 | 5% | $1,000 |
| 4 | 45% | 95 | 10% | $1,400 |
| 5 | 55% | 105 | 15% | $2,000 |

**Permanent unlock:** 150 Shiny Nickels.

## Crowd-control safeguards
- Scarecrow slow effects do not stack: only the strongest active slow applies.
- Multiple Scarecrows may be placed, subject to available pads and cash.
- Stun effects do not stack or extend indefinitely.
- After a stun ends, the intruder has **2 seconds of stun immunity**, shared across Scarecrow and Flamingo.

## Before implementation
1. Compare provisional cash costs with actual standard tower purchase and upgrade prices and cash earned around waves 10 and 15.
2. Tune damage, range, attack speed, slowing and stun in engine, particularly against Corner Lot waves 15–20.
3. Preserve existing maps and global weapon statistics unless separately approved.
4. Keep the documented values explicitly provisional until playtesting validates them.

**Suggested repository location:** `docs/game-design/specialty-towers.md`.
