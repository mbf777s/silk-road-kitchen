# Plan: Phase 4 — Pre-order

1. Classes
   1. `src/models/order.ts`: `OrderItem` and `PreOrder`.
   2. `src/models/kitchen.ts`: `Kitchen.receive(booking)` keeps a ticket per booking (dishes, quantities, start time).
   3. `src/models/booking.ts`: `Booking.preOrder`.
   4. `src/models/booking-service.ts`: `preOrderOpen(date, time, now)`, `newCode()`, `confirmBooking(...)`.
2. State
   1. `src/context/booking-context.tsx`: the cart (`OrderItem[]`), `addToCart`, `setQuantity`, the guest (`Customer`), `confirm()`.
3. Screens
   1. `src/app/dish/[id].tsx`: quantity and "Add to pre-order".
   2. `src/app/(tabs)/menu.tsx`: the "Pre-order (N)" button.
   3. `src/app/preorder.tsx`: the pre-order, the 2-hour rule, "Confirm booking".
   4. `src/app/confirmed.tsx`: the Booking confirmed screen.
4. Check
   1. `npm run check`: total 109 000 UZS, kitchen 18:00, the 2-hour rule, the kitchen ticket, unique codes.
   2. `npx tsc --noEmit`; the lab scenario in the browser at phone width.
