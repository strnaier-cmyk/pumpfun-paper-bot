// pumpfun-paper-bot: conservative momentum + pullback paper-trading bot for
// make.fun's pumpfun-replay/v2 harness. The grader runs `node /bot/main.ts`;
// the strategy lives in strategy.ts and the SDK shim is the kit's
// sdk/ts/makefun-bot.ts, vendored byte for byte in vendor/.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
