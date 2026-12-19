# Validation: Phase 4 — Pre-order

- [x] `npx tsc --noEmit` and `npm run check` pass.
- [x] Lab scenario: Friday 19:00, 4 guests → table #3; add 1 Wedding Plov and 2 Achichuk Salads.
- [x] Pre-order shows both dishes with their quantities, "Total 109 000 UZS" and "Kitchen starts cooking at 18:00".
- [x] "−" to 0 removes a dish; the total changes at once.
- [x] A booking less than 2 hours away says pre-orders are closed and offers to confirm the table only.
      (Checked by `npm run check`; in the app it shows only between 15:00 and 21:00, when a slot today is less than 2 hours away.)
- [x] "Confirm booking" opens Booking confirmed with a code like SRK-1234, the table, the dishes and the total.
- [x] After confirming, the same table at the same time is no longer free on Book a table.
- [x] All buttons are at least 56 px high (steppers 48 px); nothing is cut off at 390 px width.
