# Requirements: Phase 5 — My Bookings

## Scope
- The My Bookings tab lists the guest's bookings, newest first. Each shows the code, the status
  (Confirmed or Cancelled), the table, day and time, guests, the dishes with quantities, the total
  and the kitchen start time.
- "Cancel booking" on a confirmed booking. The app asks once more ("Yes, cancel" / "Keep it"),
  because older guests can tap by mistake.
- Cancelling: the status becomes cancelled, the table is free again at that time, and the
  pre-order is taken off the kitchen's list.

## Decisions
- Only bookings made on this phone are listed (the other guests' Friday bookings are not).
- With no bookings: "No bookings yet" and a "Book a table" button.
- `BookingService.cancelBooking(booking)` calls `booking.cancel()` and tells the kitchen.
- A cancelled booking stays in the list, greyed, without the cancel button.

## Context
- Owner Dilshod: fewer empty tables; a cancelled booking frees the table for someone else.
- Class diagram: `Booking.cancel()`; a customer can make many bookings.
