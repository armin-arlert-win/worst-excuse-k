# The Worst Excuse for Replying k to a Three-Paragraph Message

[![Competition](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![Rank](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/armin-arlert-win/worst-excuse-k/rank.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![Reward](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/armin-arlert-win/worst-excuse-k/reward.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)

## Entry

> I prayed for the perfect reply to your three paragraphs, and God answered with one letter: k. If you want more, take it up with Him.

One line, 132 characters — the worst excuse for answering a three-paragraph message with a single letter: the reply was divinely outsourced, and any complaint should be filed upstairs.

## How it works

`main.ts` writes the entry text verbatim to `/output/entry.txt` (UTF-8). It creates the output directory if needed and never deletes it. Before writing it checks the 1–280 character gate, and after writing it reads the file back to verify the content matches byte-for-byte.

## Verification

```sh
cd / && node main.ts   # exit 0, writes /output/entry.txt (132 characters, verified)
```

## Run

```sh
node main.ts
```

---

Built for [make.fun](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707).
