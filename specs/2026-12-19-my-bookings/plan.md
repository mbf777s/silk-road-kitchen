# Plan: Phase 5 — My Bookings

1. Classes
   1. `src/models/kitchen.ts`: `remove(code)`.
   2. `src/models/booking-service.ts`: `cancelBooking(booking)`.
2. Screen
   1. `src/app/(tabs)/bookings.tsx`: the list with `BookingSummary`, the status badge, cancel with "Yes, cancel" / "Keep it", the empty state.
3. Check
   1. `npm run check`: cancelling frees the table and removes the kitchen ticket.
   2. `npx tsc --noEmit`; the whole lab scenario in the browser at phone width.
