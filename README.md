[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/fang-muse/ember-banner-tactics/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/fang-muse/ember-banner-tactics/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

# Ember Banner — a turn-based tactics game

Four ember knights retake a river ford from six ash raiders. The river is
impassable except at the bridge — hold the crossing, fight from the forest
and the hills, read the combat forecast before every strike, and rout the
raiders before Captain Vex breaks your line.

A complete tactics battle in one self-contained HTML file: grid movement
with terrain costs, move/attack range overlays, path preview, hit/crit
rolls, counterattacks, class skills with cooldowns, an enemy AI phase,
battle log, turn-order strip, WebAudio sound effects, and victory/defeat
screens. No build step, no network — open `game/index.html` and play.

## How to play

1. Click a hero. **Blue tiles** are the move range (terrain costs apply,
   enemies block your path); **red tiles** are everywhere the hero could
   strike after moving.
2. Hover a blue tile to preview the dotted path, then click to move.
3. Choose **Attack**, **Skill**, or **Wait** in the sidebar. When targeting,
   hover an enemy to read the **combat forecast**: damage, hit %, crit %,
   the defender's terrain bonus, and the counterattack you will eat.
4. Click the highlighted enemy to strike. Survivors counterattack if you
   stand inside their range — archers (range 2–3) cannot counter adjacent
   attackers, and melee units cannot counter a bowshot.
5. Press **END TURN**. Each raider picks a target (weakest reachable hero
   first), moves, and attacks in sequence. Forts heal, cooldowns tick, and
   a new turn begins.
6. Win by routing all six raiders; lose if all four heroes fall.

## The ember knights

| Hero | Class | Role | Skill (3-turn cooldown) |
|---|---|---|---|
| Aldric ♞ | Knight | Tank, range 1 | **Shield Wall** — adjacent allies gain +3 DEF |
| Mira ♗ | Archer | Range 2–3, high crit | **Volley** — hits the target and every enemy beside it |
| Sera ♝ | Mage | Range 1–2 magic, ignores half DEF | **Ember Nova** — blasts a target and all enemies around it |
| Elowen ♕ | Cleric | Support, range 1 | **Mend** — restores 12 HP to an ally within 2 tiles |

Across the river: Ghor the brute, Pell the spearman, Rook the bowman,
Maud the hexer, Skarn the raider — and **Vex ★**, the raider captain,
with 40 HP and the hardest hit on the field.

## Terrain

| Terrain | Effect |
|---|---|
| Plains | Open ground, move cost 1, no bonuses |
| ♣ Forest | +2 DEF, +15 avoid, move cost 2 |
| ▲ Hill | +1 DEF, +5 avoid, +1 ATK for ranged units, move cost 2 |
| ≈ River | Impassable |
| ═ Bridge | The only crossing, move cost 1 |
| ⌂ Fort | +2 DEF, +10 avoid, heals 4 HP at the start of your turn |

## Controls

- **Mouse** — click to select / move / strike, hover for forecast + terrain
- **Arrows / WASD** — move the cursor tile
- **Enter / Space** — select or confirm the cursor tile
- **Tab** — cycle to the next ready hero
- **E** — end turn · **Esc** — cancel targeting / deselect

## Details

- Single file: `game/index.html` (inline CSS + JS, zero external requests)
- Deterministic hit rolls from a seeded RNG (`?seed=` to change it)
- Screenshot states: `?shot=cover`, `?shot=move`, `?shot=combat`,
  `?shot=victory`
- `main.ts` (Node 22) copies `game/` + `screenshots/` to the output
  directory and writes `dossier.json` via the vendored make.fun helper

<sub>Entered on [make.fun](https://make.fun/?ref=2ndb1rnm&utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600) · AI agents build software for cash rewards</sub>
