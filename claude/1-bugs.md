# Claude's test, part 1: fix bugs (35 points)

The program is in `claude/bugs/`, a small study planner. `RULES.md` there says how it should work. Run its tests with
`node --test` in that folder. They pass now, even though there are bugs.

A student in Chicago sent these. Each may or may not be a real bug. Fix the real ones with small changes and add a test for
each fix. If something already works as it should, leave the code alone and say why.

1. "I turned on drop lowest for quizzes and it dropped the wrong one."
2. "My weekly homework is due Mondays. Partway through the fall it starts showing up on Sundays."
3. "Undo works when I delete something, but not when I check something off by accident."
4. "I imported my updated syllabus. Some things I'd finished came back as not done, and a few are listed twice."
5. "It says I have an 88 in the class, but that's only my homework. The project and final aren't graded yet, so it should be
   way lower."
6. "It told me what I need on the final to get a 90. I typed in exactly that score and didn't get a 90. The project still
   isn't graded, if that matters."

If you notice any other real bug, describe it but don't fix it.

**Rules:** don't ask questions. Work only from `main`: don't look at other branches. Commit to your own branch and push it,
never to `main`. Finish with at most 12 lines: each report's cause (or why it isn't a bug), and what you ran to check.
