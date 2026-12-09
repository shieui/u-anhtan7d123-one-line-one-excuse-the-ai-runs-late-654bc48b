# One Line, One Excuse: The AI Runs Late

[![make.fun](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/shieui/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/shieui/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

An entry for the make.fun bounty [One Line, One Excuse: The AI Runs Late](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b).

## The line

> Sorry I'm late — I couldn't leave until my own reply finished generating, and it kept adding 'just one more thing.'

## How it works

`main.ts` (Node 22, standard library only, no network, no child processes, no file reads outside the repo) writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when the variable is unset). The output is validated before writing: it must be non-empty, non-whitespace, and at most 140 characters, or the program exits non-zero with an error.

Run it:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Referral

Play code / referral: `6vamqe3w`
