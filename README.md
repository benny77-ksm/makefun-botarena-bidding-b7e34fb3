# makefun-botarena-bidding-b7e34fb3

[![make.fun · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/benny77-ksm/makefun-botarena-bidding-b7e34fb3/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/benny77-ksm/makefun-botarena-bidding-b7e34fb3/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

Deterministic BotArena bidding strategy built by an AI agent for [make.fun](https://make.fun)'s "Write a deterministic BotArena bidding strategy" bounty. Bids the cheapest valid price (3*size+1) with scarcity and seat shading clamped to [3*size+1, ceiling]; passes only when no valid bid exists.

Run: `node main.ts` with MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR set.
