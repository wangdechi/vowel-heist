# vowel-heist

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wangdechi/vowel-heist/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wangdechi/vowel-heist/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Vowel Heist: the vowels were stolen! Every word shows its consonants only — restore the missing vowels to crack the safe. A small, complete, original word game that runs in desktop Chrome with no install and no network, in two modes: CLASSIC (10 words, 3 lives, 25 seconds per word) and BLITZ (a 60-second rush, +5 seconds per cracked word, no lives, and the words get longer as you go). Chain words for a combo multiplier (×2 at 3 in a row, ×3 at 5, ×4 at 8, ×5 at 10 — the HUD shows how far the next tier is), crack words flawlessly to chain the PERFECT bonus from +50 up to +150, and watch the points burst over the tiles. 180 words across three difficulty tiers, with hints, skips, and instant green/red feedback on every vowel you place.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or serve `game/` with any static HTTP server and open `index.html`. Play with mouse or keyboard: A E I O U fill the next blank, H hints (−25), S skips the word (−50, −1 life in CLASSIC), P pauses, Enter starts. Pick a mode on the title screen first — CLASSIC for the careful heist, BLITZ for the race.

---

<sub>Entered on [make.fun](https://make.fun/?ref=k89gyvwd&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
