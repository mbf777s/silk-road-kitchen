# Plan: Phase 3 — Book a table

1. Time helpers
   1. `src/models/time.ts`: "19:00" ↔ minutes, the next 7 days, the time slots, the Date of a booking.
2. Classes
   1. `src/models/booking.ts`: `Customer`, `Table` with `isFree(date, time)`, `Booking` with `confirm()` and `cancel()`.
   2. `src/models/booking-service.ts`: `findFreeTable(date, time, guests)` and `suggestTimes(date, guests)`.
   3. `src/data/tables.ts`: the 5 tables and the bookings of other guests on Friday.
3. State
   1. `src/context/booking-context.tsx`: one `BookingService`, and the guest's choice (day, time, guests, name, phone).
   2. Wrap the root layout in the provider.
4. Screen
   1. `src/components/Chip.tsx`: a large selectable button for days and times.
   2. `src/app/book.tsx`: day, time, guests, the result (table found / no free table with other times), name, phone, "Continue to pre-order".
   3. `src/app/preorder.tsx`: placeholder for Phase 4.
5. Check
   1. `scripts/check-models.mjs` (`npm run check`): `isFree`, `findFreeTable`, `suggestTimes`.
   2. `npx tsc --noEmit` passes; go through `validation.md` at phone width.
