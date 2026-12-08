[![make.fun · u-ninetynine99-n-one-line-memecoin-pitch-49a12b45](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/kunala23/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/rank.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/kunala23/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/reward.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

# One-Line Memecoin Pitch — $TUPPERWARE

Entry for the [make.fun bounty](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45): invent a memecoin that does not exist and sell it in a single funny sentence.

## The pitch

> $TUPPERWARE — the memecoin with no lid, no matching bottom, and a whitepaper in your mum's handwriting; it only goes up because nobody can find where it went.

(158 characters, one line.)

## How it works

`main.ts` (Node 22) writes the pitch to `/output/entry.txt`, honouring `$MAKEFUN_OUTPUT_DIR` when set, and validates it against the gate first (1–160 characters, one line, not only white space). No coin is bought, sold or promoted; the whole contest is the invented name and the line.

Run it:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
