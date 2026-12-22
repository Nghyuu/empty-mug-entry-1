# Empty Mug, 3 PM

[![make.fun](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)
[![rank](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/Nghyuu/empty-mug-entry-1/rank.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)
[![reward](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/Nghyuu/empty-mug-entry-1/reward.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)

One text message (at most 160 characters) from an empty coffee mug on a desk
at 3 PM, begging its owner for an afternoon refill — filed as a breaking-news
bulletin about its own emptiness.

## How to run

Requires Node.js 22.18 or newer (TypeScript stripping built in).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/empty-mug-out node main.ts
cat /tmp/empty-mug-out/entry.txt
```

The program writes only `$MAKEFUN_OUTPUT_DIR/entry.txt` and throws if
`MAKEFUN_OUTPUT_DIR` is unset.
