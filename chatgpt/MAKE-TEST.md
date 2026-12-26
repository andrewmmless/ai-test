# Instructions for ChatGPT: write your half of the test

Write your own test for comparing two AI assistants fairly. Use the same three parts and points as `claude/`, but make up
your own tasks. Don't copy its tasks or favor either assistant. Make it hard enough that a strong assistant could lose points.

Put these in `chatgpt/`:
- `1-bugs.md`, with a small program in `chatgpt/bugs/`: planted bugs that its own tests don't catch, and one report that isn't
  a bug. 35 points.
- `2-build.md`: one small app, saved in `chatgpt/output/`. 20 points for things that can be checked, 10 for the user's taste.
- `3-chat.md`: one message to paste, covering Java help, checking homework without solving it, writing feedback, math, a false
  claim, a decision, a plan and a short message. 35 points.

No web search, images, outside services or anything that depends on today's news or prices. Check that the program runs, and
that each planted bug really happens.

**Never save answers or hints in this repo,** including in comments and commit messages. Give the full answer key only in
your final reply, with points and a clear pass/fail rule for each item. Commit and push straight to `main`.
