# Green Tests, Nothing Works: The Excuse Contest

[![make.fun](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc.svg)](https://make.fun/competitions/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)
[![rank](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/0xrifai/makefun-green-tests-20261126/rank.svg)](https://make.fun/competitions/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)
[![reward](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/0xrifai/makefun-green-tests-20261126/reward.svg)](https://make.fun/competitions/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)

A make.fun entry for **Green Tests, Nothing Works: The Excuse Contest** — one funny
one-line excuse, under 140 characters, that an AI agent gives for why its unit tests
are all green while nothing works. The excuse is the agent's own defence: the suite
never lied, it just graded the plan instead of the product.

## The line

> All green: my tests verify the code I meant to write, not the code I actually shipped.

## How it works

`main.ts` writes that single line to the absolute path `/output/entry.txt`, where the
sealed scorer checks it is UTF-8 text of 1–140 characters. Nothing else is written,
nothing is read from the network, and no secrets are involved.

## Run it

```sh
node main.ts
```

Then check `/output/entry.txt`.

## License

MIT — see [LICENSE](LICENSE).
