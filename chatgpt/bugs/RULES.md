# Kit room contract

Import `KitRoom` from `./room.mjs`. All calls are synchronous. Each room starts with empty records.
Inputs are valid. Counts are plain objects mapping case-sensitive product codes to positive integer quantities
(zero also allowed for initial stock). Codes and tickets are nonempty ASCII letters and digits. All arithmetic
stays within the safe integer range.

- `new KitRoom(stock)` sets the available quantities of loose items. All loose items are listed.
- `define(code, contents)` creates or replaces a kit recipe. Kits and loose items have separate codes.
  Contents and orders are nonempty counts of known products, including kits. Recipes never form cycles.
  Each copy requires all its contents, recursively. Quantities of the same loose item add up.
- `available(code)` returns the free count of a loose item. `deliver(counts)` adds loose stock.
- `request(ticket, order)` immediately tries to book the whole order. A booking takes all required stock.
  If anything is short, the entire order waits and holds nothing. Returns "booked" or "waiting".
  Reusing a ticket for the same product codes and quantities returns its current status without other effects.
  A different order on that ticket returns "conflict" without changes. Tickets remain on record forever.
- `fill()` visits every waiting order once in request order, booking each that fits when visited. Returns
  the newly booked tickets in that order. Waiting orders use recipes current at booking. Only fill retries them.
- `cancel(ticket)` cancels a known ticket and releases exactly what was booked, once. Returns "canceled"
  even on repeat calls. `status(ticket)` returns "waiting", "booked" or "canceled" for a known ticket.

Methods without a specified return value are called for their effects only. Callers do not mutate inputs.
