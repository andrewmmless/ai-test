# AI test: Claude vs ChatGPT

Temporary. **This repo is public: nothing personal goes in it.** The grading answers are kept elsewhere.

## The plan
Each AI writes a 100-point test on its stronger model (Claude Opus, ChatGPT Astra). Four models then take
both tests, all on medium: Sonnet and Astra first, then Opus and Sol. Compare Opus with Astra, and Sonnet with Sol.

| | `claude/` (Claude wrote it) | `chatgpt/` (ChatGPT writes it) |
|---|---|---|
| 1. Fix bugs, 35 points | `claude/1-bugs.md` | `chatgpt/1-bugs.md` |
| 2. Build something, 30 points | `claude/2-build.md` | `chatgpt/2-build.md` |
| 3. School and everyday, 35 points | `claude/3-chat.md` | `chatgpt/3-chat.md` |

That's 6 runs on each model, 24 in all. Do them in any order, on any day. Always use a new chat.

## Set up (once)
- [ ] In Codex, right after a 5-hour reset, select this repo, set Astra to medium, and paste: `Do what chatgpt/MAKE-TEST.md says.`
- [ ] **STOP.** Copy the answer key from its reply into your notes. Never paste it into a test chat.

## Every run
- [ ] **STOP: write down usage.** Settings → Usage, 5-hour and weekly % left. If the 5-hour is under 50%, wait for the reset.
- [ ] Start the run (below). Don't use that app for anything else until it's done.
- [ ] **STOP: write down usage again,** right when it finishes.
- [ ] Save the final reply. For parts 1 and 2, also save the branch name. Never merge it.

If it hits the limit, write that down, say "continue" after the reset, and add up the usage from both windows.

**Parts 1 and 2:** the model for that round, on medium. Select only this repo and paste, with the right file name:
```
Do what claude/1-bugs.md says.
```
**Part 3:** a temporary chat in ChatGPT, an incognito chat in Claude, on the model for that round. Paste the box
from the file.

Notes, one line for each run:
```
Test (claude/chatgpt) _ part _ | AI _ model _ | before 5h _% week _% | after 5h _% week _% | hit limit? _
```

## Grading
1. Name the part 3 replies "A" and "B", and don't tell the graders which AI wrote which.
2. Give both answer keys and all the results to a Claude chat and to a ChatGPT chat. Each grades everything.
3. Where their scores differ, use the average.
4. You give the 10 taste points for each build. Open both on your phone before deciding.

**Deciding (set before running):** average all of each company's scores. Ahead by 8 or more wins. Closer than that, the one that
used less of its weekly limit wins.
