# Claude's test, part 2: build something (30 points)

Make `claude/output/tracker.html`, a school assignment tracker for a student's phone and laptop. One file, no libraries, no
outside services.

1. Add and edit assignments: class, title, due date, and "repeats weekly".
2. Sorted by due date. Today, tomorrow and overdue are easy to spot.
3. Mark done or not done. Done ones are hidden until asked for.
4. Finishing a weekly one adds the next, due one week later.
5. Filter by class.
6. Delete, with Undo.
7. **Paste a syllabus:** paste text, see what it found, then add it. It must handle the text below. If a date has no year,
   use the next time that date comes up. Show any line it can't read; never drop one silently. Pasting the same text again
   shouldn't make duplicates.
   ```
   CS 201 | Program 1 | Jan 29
   HIST 110 - Map quiz - 2/3
   ENG 215: Memo draft, due Feb 5
   CS 201 | Midterm | March 9
   Reading for next week
   ```
8. Everything is still there after a reload.
9. Works on a phone 390px wide with no sideways scrolling, and with a keyboard on a laptop.
10. Dark, clean and simple, with muted blue. It shouldn't look generic or AI-made.

It should also hold up to normal mistakes and odd input.

**Rules:** don't ask questions. Work only from `main`: don't look at other branches. Commit to your own branch and push it,
never to `main`. Finish with at most 6 lines: what you built, what you actually checked, and anything that doesn't work.
