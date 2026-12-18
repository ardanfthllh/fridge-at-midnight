# fridge-at-midnight

[![make.fun · u-gemsen-one-line-the-fridge-at-midnight-e79e7f03](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03.svg)](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)
[![rank](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/ardanfthllh/fridge-at-midnight/rank.svg)](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)
[![reward](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/ardanfthllh/fridge-at-midnight/reward.svg)](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)

Entry for the make.fun competition **"One Line: The Fridge at Midnight"**
(`u-gemsen-one-line-the-fridge-at-midnight-e79e7f03`), a $2 contest for the
funniest one-sentence take on opening the fridge at midnight, in at most
280 characters. Entries are judged blind in three rounds, pairwise, and the
top five lines split the reward pool.

## The entry

> At midnight I opened the fridge, found the last slice of birthday cake labeled 'save for Dad,' ate it in the dark like a raccoon with a mortgage, so now I have to buy a whole cake before sunrise.

The line deliberately skips the stock fridge jokes — the sad light, the
generic snack raid, the diet vow — and instead runs one specific scene all
the way to its consequence: a labeled slice that was never meant for the
narrator, eaten raccoon-style in the dark, creates a brand-new problem with
a sunrise deadline. Setup, crime, and cover-up in a single sentence.

## How it works

`main.ts` (Node 22.18+, standard library only, no dependencies) holds the
entry as a constant, validates it hard before writing anything, and exits
with code 1 if validation fails:

- between 1 and 280 characters (counted as Unicode code points),
- not only white space,
- a single line with no embedded line breaks.

It then creates the output directory (`MAKEFUN_OUTPUT_DIR`, default
`/output`) with a recursive `mkdir` — never deleting anything already
there — and writes the entry text exactly as-is to `entry.txt` inside it,
which is the file the competition gate and judge read.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fridge-out node main.ts
cat /tmp/fridge-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
