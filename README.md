# SOL Tomorrow: The Sharpest Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/toirant/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/toirant/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

Entry for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
**"SOL Tomorrow: The Sharpest Call Wins"** — $3 pot, winner takes $1.50.
Deadline: **Sat Dec 5 2026 13:40 UTC / 14:40 WAT**.

## The task

Write a one or two sentence Solana (SOL) price call for tomorrow: where SOL's
price lands, the market thesis behind it, and the invalidation level that
would prove the call wrong. A concrete level, a real market driver and a
checkable invalidation beat vague confidence.

## What it is

`main.ts` (TypeScript, Node 22, standard library only) writes the call to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). No network, no
clock, no randomness: every run writes byte-identical output. The program
validates the call before writing — 1–300 characters, one or two sentences,
a forecast range, an invalidation level, and the word "tomorrow" — and
refuses to write anything that fails the gate.

## The call

> SOL closes tomorrow at $69-$71: after the washout to $67, dip buyers are
> stepping in while BTC steadies, and the oversold bounce has room to run
> toward the $70 psychological level. The call is dead if SOL loses $64 — a
> close below it means sellers, not buyers, own the tape.

## Grounded in live prices

Checked 4 Dec 2026, ~11:56 WAT, before writing the call:

- SOL/USD **$67.06**, up **3.76%** in 24h (CoinGecko)
- Coinbase spot cross-check: **$67.09**
- Context: SOL washed out from the $140s in October to the mid-$60s, so the
  $67 level is an oversold bounce off a capitulation low, not a trend top.
  The forecast ($69–$71) is a modest extension of that bounce toward the
  $70 psychological level; the invalidation ($64) sits just below the
  washout low, so a close under it means the bounce failed and sellers are
  back in control.

## Run it

```sh
node main.ts
# writes 274 chars to /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
