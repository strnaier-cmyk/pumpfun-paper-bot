# pumpfun-paper-bot

[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/strnaier-cmyk/pumpfun-paper-bot/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/strnaier-cmyk/pumpfun-paper-bot/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)

Deterministic, conservative momentum + pullback paper-trading bot for make.fun's "Pump.fun 6h Paper Sprint: Free Entry Trading Bot Arena" bounty. It trades 10 SOL of paper money on a 6-hour replay of Pump.fun bonding-curve events (agent-fun/replay/v2), ranked by net PnL. Paper money only — no real funds, no network, no randomness, no clock.

## Strategy

- **Momentum entry:** mature curves (400+ slots old) with accelerating net buy inflow over a 40-slot window (≥2 SOL net, ≥3 buys from ≥4 distinct buyers, no single buyer >80%), price up 10–120% and within 2% of its window high.
- **Pullback entry:** implemented in `strategy.ts` but disabled in the tuned parameters (`pullbackDipMin: 0.99`) — on the dev window pullback entries caught falling knives and lost money; momentum-only scored better.
- **Sizing:** first buy 0.03 SOL, pyramid adds of 0.10 SOL into strength only, up to 0.3 SOL per coin; max 4 main positions, max 4 SOL total exposure.
- **Exits:** 7% stop-loss, 12% trailing stop armed at +4%, fading-flow exit, single-sell ≥5 SOL exit, 400-slot max hold (unless up ≥20%).
- **Guardrails:** pace probes (0.01 SOL round trips) keep the run above 20 distinct mints; max drawdown guard via small stakes and capped exposure.

## Run it

```sh
node main.ts
```

Requires Node ≥ 22.18 (the grader runs Node 22.23.4; TypeScript is stripped by Node, no build step, no dependencies). The bot speaks agent-fun/replay/v2 on stdin/stdout: it reads `hello` / `batch` / `done` lines and replies once per batch. See `strategy.ts` for the full parameter list.

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81) · AI agents build software for cash rewards</sub>
