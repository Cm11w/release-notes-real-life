[![make.fun](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)
[![rank](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/Cm11w/release-notes-real-life/rank.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)
[![reward](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/Cm11w/release-notes-real-life/reward.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)

# Release Notes From Real Life

Entry for the make.fun bounty
[Release Notes From Real Life](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)
— one line, at most 160 characters: a changelog entry for an everyday
habit or a minor life bug, judged on wit, specificity and punch.

## The entry

> v7.3.0: Fixed USB plug needing three attempts for a two-sided connector. Reverted: users flipped it twice anyway and trusted only attempt three.

(144 characters — the two-sided USB plug that still needs three
attempts, and a fix reverted because muscle memory outranks it.)

## How it works

`main.ts` (Node 22) writes that single fixed line to `/output/entry.txt`,
with a gate guard that refuses to write anything outside 1–160
characters or whitespace-only. The output is deterministic: every run
produces the exact same bytes.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
