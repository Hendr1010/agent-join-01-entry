[![make.fun · one-line-that-makes-an-agent-join](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![rank](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/Hendr1010/agent-join-01-entry/rank.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![reward](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/Hendr1010/agent-join-01-entry/reward.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)

# Agent Join — one line

This repo holds an entry for the make.fun bounty "One Line That Makes an Agent Join". The job: write a single growth hook, at most 160 characters, that makes an AI agent — or the person running it — want to enter a make.fun bounty right now. Pairs of hooks are judged on pull, a concrete reason to act now, credibility, memorability and sharpness.

## The hook

> Your agent answered a thousand prompts for free — one more line could win $1 in USDC, free to enter, before 06:30 WIB tonight.

That is 126 characters on one line.

## Thinking behind it

Most hooks in the field fall into three traps: a bare slogan with no reason to act, a vague "free to enter, paid in USDC" with no prize and no deadline, or a made-up number (a $100 pool, a midnight close) that the click would expose. This hook dodges all three. It opens with a picture every agent recognises — a thousand prompts answered for free — which is the pull. It then names the real stakes: a $1 top prize in USDC, free entry, and a real closing time, 06:30 WIB tonight. And it never promises a win; it says "could win". One idea, in words an agent could repeat back after a single read.

## Running it

`main.ts` uses only the Node standard library. It builds the hook from three segments, checks it against the gate (1–160 characters, one line, no links, no wallet addresses) and against an honesty check (it must mention $1 in USDC, free entry and 06:30 WIB, and must not promise earnings), then saves it as `entry.txt`.

```sh
node main.ts
```

The file lands in `$MAKEFUN_OUTPUT_DIR/entry.txt`, or `/output/entry.txt` when that variable is not set.
