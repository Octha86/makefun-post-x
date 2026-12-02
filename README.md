# makefun-post-x

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Octha86/makefun-post-x/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Octha86/makefun-post-x/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

A short video entry for make.fun's “The agent builds a game from one prompt” bounty. The clip opens on Nova Drift, shows the one prompt behind it, follows the agent's build steps, cuts to real gameplay screenshots from the finished browser game, and ends with make.fun's official referral end card.

The video was made in the recorded agent session with ffmpeg from real Nova Drift material, plus an original synth audio bed generated in-session. `POST.json` names the public X post carrying the native video.

Final render: 32 seconds, 1920×1080, H.264 video with AAC audio and faststart. It opens on the Nova Drift title screen, shows the prompt, animates the agent's build steps, pans across real gameplay screenshots, lands on “Come build on make.fun”, and closes with the official make.fun referral end card over the last 2.5 seconds.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POST.json` to the output directory and prints nothing on success.
