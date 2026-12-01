[![make.fun](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/Sidik9991/makefun-one-funny-line/rank.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/Sidik9991/makefun-one-funny-line/reward.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)

# One Funny Line

Entry for the [make.fun bounty "One Funny Line"](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a) ($2, deadline 2026-12-01T19:10:00Z).

## The line

> My password manager forgot my password, so now we're both locked out of my life.

80 characters, one line. The tool built to remember forgets — and the punch turns a login problem into a life problem. One concrete object, one twist at the end, nothing wasted.

## How it works

`main.ts` (Node 22) holds 8 candidate lines as data, scores each against the judge brief's five criteria in the brief's own order — (1) genuinely funny, setup + payoff, (2) surprise, (3) fresh, (4) economical, (5) sounds right out loud — with weights 5/4/3/2/1, picks the winner at runtime, writes it to `/output/entry.txt`, then re-reads the file and validates the gate (non-blank, exactly one line, 1–200 characters).

Run it:

```sh
node main.ts
cat /output/entry.txt
```

## Scoring

| Score | Line |
|------:|------|
| 30 | My password manager forgot my password, so now we're both locked out of my life. |
| 29 | My plants unionized while I was on holiday; their only demand is water. |
| 28 | I told my AI assistant I needed a day off; it booked me a meeting called Rest (Optional). |
| 27 | My smartwatch cheered my 10,000 steps today — I was only pacing while my code compiled. |
