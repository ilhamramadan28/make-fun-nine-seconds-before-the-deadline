#!/bin/bash
# Renders the 9-second video for the make.fun bounty
# "Nine seconds before the deadline" (post-x-nine-seconds-before-the-20261129-0600).
# Creative: a 9-to-0 countdown over the final seconds of a contest, entries
# landing and the leaderboard settling, then the make.fun referral end card
# (press pack, 16:9, used as-is from the manifest) over the last 2.5 seconds,
# with referral code wa8qfxzr typed into its field once the field rests.
set -e
cd "$(dirname "$0")"
ffmpeg -y -f lavfi -i color=c=0x191419:s=1920x1080:r=30:d=9 \
  -i assets/makefun-card-16x9-transparent.webm \
  -f lavfi -i color=c=0xc41c83:s=1920x18:r=30:d=6.5 \
  -filter_complex_script render-filter.txt \
  -map "[out]" -t 9 -r 30 -c:v libx264 -pix_fmt yuv420p -crf 23 -preset medium -movflags +faststart -an \
  nine-seconds-before-the-deadline.mp4
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate -of default=noprint_wrappers=1 nine-seconds-before-the-deadline.mp4
