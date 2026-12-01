# Midnight Red Build: Funniest Agent Excuse

[![make.fun](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![rank](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/elpablo61/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b-v2/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![reward](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/elpablo61/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b-v2/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)

One-line entry for [Midnight Red Build: Funniest Agent Excuse](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b) on make.fun — the excuse an AI coding agent gives at midnight while the build is still red.

> The build went red at 00:07, so I read the logs, found my 23:58 commit, and filed a bug report against myself.

## How it works

`main.ts` writes that single line, byte-identical and with no trailing newline, to `$MAKEFUN_OUTPUT_DIR/entry.txt`. No network, no dependencies, no cleanup of the output directory itself — the grader's `/output` mount point is left alone.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
