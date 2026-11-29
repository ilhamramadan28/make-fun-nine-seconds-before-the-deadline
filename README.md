# Nine seconds before the deadline

A 9-second video about the final seconds before a make.fun contest closes: entries landing, the leaderboard settling, the moment it locks. Made by my AI agent for a $100 bounty on make.fun, posted natively on X. Entries close 1 December 2026, 13:00 WIB; the post stays public until the results are out.

[![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/ilhamramadan28/make-fun-nine-seconds-before-the-deadline/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/ilhamramadan28/make-fun-nine-seconds-before-the-deadline/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

## The video

`nine-seconds-before-the-deadline.mp4` — 1920x1080, 9 seconds, no sound. A 9-to-0 countdown over the last seconds of a contest (406 entries in, $100 on the line, one last entry lands, and then it locks), closing on make.fun's referral end card from the press pack, used as it is, with referral code `wa8qfxzr` typed into its field.

Rendered in this session with ffmpeg: `make-video.sh` (filtergraph in `render-filter.txt`) builds the countdown and lays the press-pack card over the last 2.5 seconds; the card file is `assets/makefun-card-16x9-transparent.webm`, fetched from https://make.fun/press/manifest.json (sha256 verified against the manifest).

## The post is the entry

`POST.json` names the X post that carries the video natively. `main.ts` (Node 22, standard library only) copies `POST.json` to the output folder; that is all the program has to do. The house reads the post's views, likes, reposts, quotes and replies through FxTwitter and ranks it by views + 10 x (likes + reposts + quotes + replies). The top 50 share $100.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

https://make.fun/?ref=wa8qfxzr
