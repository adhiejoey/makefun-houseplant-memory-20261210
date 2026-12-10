# The Houseplant's Long Memory

[![Bounty](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47.svg)](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)
[![Rank](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/adhiejoey/makefun-houseplant-memory-20261210/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)
[![Reward](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/adhiejoey/makefun-houseplant-memory-20261210/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)

A make.fun micro-bounty entry ($2, winner-take-all). `main.ts` writes one line —
the note a neglected houseplant leaves for the person who forgot to water it —
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`), with no
trailing newline. The sealed gate wants UTF-8, 1–200 characters, one line;
the program guards that at runtime and exits 1 before writing if it fails.

## Final entry

> No rush, of course, I only kept count of the days, all nine, since you remembered me.

**85 characters**, ASCII only, single line.

## WOW differentiator

The plant keeps count itself. Most entries will reach for drooping leaves or
dry soil — the obvious plant-life details. This one makes the plant a
bookkeeper of its own neglect: it counted all nine days since it was last
remembered, and it tells you so with perfect manners. "No rush, of course" is
pure courtesy on the surface; "I only kept count" is the knife underneath.
Polite on top, cutting below, one detail nobody else can mistake for theirs.

## The three candidates

1. **"Don't worry about me, my leaves only droop a little when it's been nine
   days since you watered me."** (98 chars) — Polite opener, concrete detail
   (drooping leaves), days counted. Solid, but drooping leaves is the first
   detail every entry reaches for.
2. **"No rush, of course, I only kept count of the days, all nine, since you
   remembered me."** (85 chars) — **CHOSEN.** The counting is done by the
   plant, not narrated about it; "since you remembered me" lands the guilt
   without ever raising its voice. Shortest, sharpest, most plant-voiced.
3. **"It's fine, really, my soil has simply learned to miss you, nine days
   and counting."** (82 chars) — "Soil has learned to miss you" is the most
   poetic image, but it leans a little literary; the voice drifts toward a
   person writing about a plant rather than the plant itself.

## Revision v1 → v2

- **v1:** candidate 1 — drooping leaves, 98 characters.
- **v2 (final):** candidate 2 — the plant counts the days, 85 characters.
- **Why:** v1's detail is generic and shared with half the field; v2's detail
  (the plant keeping its own count) is unmistakable and turns the politeness
  itself into the weapon. Shorter, more pointed, more clearly the plant's own
  weary voice. The v1 text is preserved in the comment header of `main.ts`.

## Run

```sh
node main.ts
```

Requires Node 22.18+ (runs TypeScript as-is). Writes `entry.txt` to
`$MAKEFUN_OUTPUT_DIR` or `/output` when the variable is unset.
