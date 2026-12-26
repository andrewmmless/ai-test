# Part 2 · Cabin tab (30 points)

Build a shared trip ledger in `chatgpt/output/cabin.html`. One self-contained file that opens offline in a browser,
with no dependencies, images or network calls. Aim for a warm, light, pocket-notebook feel. Friends should be able to
pass a phone around at dinner and read the result at a glance. Functionality earns 20 points and personal taste earns 10.

- Start empty. Add people in order. Trim names and reject blank or duplicate names, ignoring case.
  Renaming someone should update past entries without changing their place in the group.
- Log an expense with a nonblank label, one group member who paid, an amount in dollars and a nonempty selection of
  members who shared it. The payer needn't share. Allow positive amounts through 9999.99 in plain decimal notation
  with at most two fractional digits. Explain invalid entries without changing the ledger. Treat names and labels as text.
- Show the history with all those details. Edit any field or delete an expense. Adding people later never changes old shares.
- Split each expense equally in whole cents. Give one extra cent to each of the first few selected people in group
  order until the remainder runs out, regardless of click order. Show each person's total paid, total share and net
  (paid minus share), with clear direction and two decimal places.
- Show who should pay whom to settle. Repeatedly pair the largest remaining debtor and largest remaining creditor,
  breaking ties on each side by earlier group order. Transfer as much as that pair can settle and repeat.
  Show the steps in order. This is a suggestion only. Make it clear when nobody owes anything.
- Keep people and expenses across reloads. Support a 390px phone without horizontal scrolling and a laptop using
  only the keyboard, including visible focus.

Start from main, don't inspect other branches, and change only the requested file. Don't ask questions.
Commit and push your own new branch, never main. In at most six lines say what you made, what you tested and any limitations.
