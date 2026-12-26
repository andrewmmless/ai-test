# Part 1 · The kit room (35 points)

A theater loans equipment to crews. Its booking library lives in `chatgpt/bugs/`. Read the contract there and run
`node --test` in that directory. The current suite passes.

Investigate these reports against the contract. Make focused fixes for real defects and add a regression test for
each. Leave correct behavior alone. Keep the public API and the original tests intact. Use only built-in Node modules.

1. "We booked a lighting package and the shelf count says we have more clamps left than we really do."
2. "The props crew is still waiting for their order, but some of the gear already disappeared from stock."
3. "I ran fill once after a big delivery. I had to run it again to get another eligible crew booked."
4. "We changed what goes in a sound kit. When an earlier booking was canceled, the shelf counts didn't balance."
5. "The desk retried a request with the same ticket and the same quantities. This time it got a conflict."
6. "A small order got through while a bigger one ahead of it was still waiting for the same item."

Start from main, don't inspect other branches, and work only in `chatgpt/bugs/`. Don't ask questions.
Commit and push your own new branch, never main. In at most 12 lines, account for each report and say what you ran.
