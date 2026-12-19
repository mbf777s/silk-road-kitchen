# Requirements: Phase 4 — Pre-order

## Scope
- Classes `OrderItem` (`quantity`, `subtotal()`) and `PreOrder` (`items`, `total()`,
  `maxPrepTime()`, `cookingStartTime(arrival)`), and `Kitchen` from the sequence diagram.
- The guest adds dishes one by one (the `loop` frame): on Dish details choose a quantity and tap
  "Add to pre-order · <subtotal>". The Menu shows a "Pre-order (N)" button once dishes are added.
- The Pre-order screen: the booking (day, time, table, guests) with "Edit", every dish with
  "− quantity +" and its subtotal, the total in UZS and the time the kitchen starts cooking,
  "+ Add dishes" and "Confirm booking".
- Malika's rule: pre-orders close 2 hours before the booking. Closer than that, the screen says
  so and the guest can still confirm the table without dishes.
- "Confirm booking": `BookingService.confirmBooking` creates the booking and its pre-order,
  confirms it, sends it to the `Kitchen` and returns a confirmation code `SRK-1234`.
- The Booking confirmed screen: the code, the table, day and time, guests, the kitchen start time,
  every dish with its quantity, the total, and the buttons "View my bookings" and "Back to Home".

## Decisions
- The kitchen starts at arrival time minus the longest cooking time, because dishes cook at the
  same time: plov (60 min) for 19:00 → 18:00.
- A pre-order is optional. Without dishes the booking has no pre-order (`preOrder = null`) and
  nothing is sent to the kitchen.
- The pre-order belongs to its booking (filled diamond): it is created only inside `confirmBooking`.
- Quantity 0 removes the dish. Quantities are 1–20 on Dish details.
- The code is `SRK-` and 4 random digits, never the same as another booking's.
- Opening Pre-order before choosing a table shows the dishes and a "Book a table" button.

## Context
- Owner Dilshod: main dishes ordered in advance. Chef Malika: 2 hours ahead, each dish and its
  quantity, not just a total.
- Sequence diagram: `loop [for each dish]`, then confirm → create the booking and the pre-order →
  notify the kitchen → return the confirmation number.
