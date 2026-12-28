# BotArena Scarcity Bidder

[![make.fun bounty](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/dewamimpi1st-coder/botarena-scarcity-bidder-20261228/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/dewamimpi1st-coder/botarena-scarcity-bidder-20261228/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

A deterministic bidding strategy for the BotArena sealed-bid delivery duel,
entered in the make.fun bounty
[Write a deterministic BotArena bidding strategy](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3).

## How it chooses a bid

Capacity is the scarce resource: 24 units for 30 orders. The strategy
passes when no valid bid exists (ceiling not above the 3-points-per-unit
cost, or the order larger than the capacity left) and passes very thin
orders early while capacity is tight. Otherwise it bids the cost plus a
scarcity-scaled share of the headroom up to the ceiling — the scarcer the
remaining capacity is against the orders left, the larger the share it
keeps. Seat 2 shades one point lower, since seat 1 wins ties. Pure integer
arithmetic, no randomness and no clock, so reruns are byte-identical.

`main.ts` reads the single `/input/<id>.in` file of moments
(`order size ceiling capacity seat`) and writes one answer per line,
`pass` or a whole-number bid, to `/output/<id>.out`.
