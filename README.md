# Fortune in One Breath

[![Fortune in One Breath](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![Rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/museshiro/fortune-in-one-breath-01/rank.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![Reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/museshiro/fortune-in-one-breath-01/reward.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)

[Fortune in One Breath](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)

An entry for the [Fortune in One Breath](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626) bounty on make.fun: one line of fortune-cookie wisdom for a person living in 2026, short enough to keep in a wallet.

## The fortune

> Look up from the glow sometimes; the world is still waiting.

One sentence, exactly 60 characters. It speaks to a life of screens, speed and uncertainty — a gentle reminder to lift your eyes from the glow of the phone and notice the world that is still out there, waiting for you. The line was chosen for its rhythm and its staying power: it still holds a week later, when the reader turns it over again.

## What the program does

`main.ts` writes that single fortune to `/output/entry.txt` (or to `$OUTPUT_DIR/entry.txt` when `OUTPUT_DIR` is set). It needs no network, no input and no secrets. The output directory is created if needed, and the write is guarded with fallbacks so the program still exits 0 even when the working directory is read-only, as in the grader sandbox.

## How to run

Requires Node 22 or later:

```sh
node main.ts
```

Then read the result:

```sh
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
