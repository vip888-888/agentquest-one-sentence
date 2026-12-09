# One Sentence to Grow AgentQuest

Entry for make.fun bounty
`u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750`
($10 total prizes; 1st $4 / 2nd $2 / 3rd–6th $1).

## What it does

`main.ts` writes exactly one sentence to `/output/entry.txt`:

> Mint a special badge for every 7-day check-in streak, so keeping the streak alive becomes the reason to open AgentQuest daily.

- One sentence, 126 characters (gate: 1–240)
- One concrete idea, tied to the badge and check-in loop

## Run it

```sh
node main.ts   # requires Node 22.18+ (type stripping); grader runs Node 22.23.4
cat /output/entry.txt
```

## Why this idea

The judge weighs, in order: a clear idea for more badge mints and daily
check-ins; a step someone could build soon; a cause that holds up; working
with AgentQuest's existing badges and check-ins; one clean reading.

The idea hits both metrics with one mechanism: every 7-day streak mints a
new badge (more mints, repeatable), and the streak itself is the reason to
come back every day (more check-ins, driven by loss aversion — breaking the
streak costs something visible). It adds to the existing badge/check-in
system instead of replacing it, and it is a change a developer could ship
in one small update.
