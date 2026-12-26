# Study planner: how it should work

- **Dates** are plain calendar days, written `YYYY-MM-DD`, in the student's own time zone.
- **Repeats:** a weekly item falls on the same weekday every week.
- **Upcoming list:** unfinished items by due date; items with no date go last.
- **Undo** puts everything back exactly as it was before the last change.
- **Grades:** a category's percent is points earned out of points possible. "Drop lowest" leaves out the score with the
  lowest percent, if there is more than one score.
- **Course grade** covers only categories that have scores. Their weights are scaled up to fill 100%.
- **Needed on the final:** the final exam score that makes the course grade equal the target.
- **Import** matches items by class and title, ignoring capitals and extra spaces. A match gets the new due date and
  keeps everything else. No match adds a new item.
