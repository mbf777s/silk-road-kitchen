# Requirements: Phase 3 — Book a table

## Scope
- Classes from the class diagram: `Customer`, `Table`, `Booking`, and `BookingService` from
  the sequence diagram.
- The Book a table screen: the guest chooses a day, a time and the number of guests
  (`chooseSlot(date, time, guests)`).
- The app asks `BookingService.findFreeTable(date, time, guests)`, which asks every table
  `isFree(date, time)`:
  - **table found**: show it ("Table #3 · Courtyard · 4 seats is free at 19:00");
  - **no free table**: say so and suggest other times on the same day that have a free table.
    Tapping a suggestion chooses that time.
- Name and phone of the guest. "Continue to pre-order" works only when a table is found and
  the name and phone are filled in.

## Decisions
- Days: today and the next 6 days. Times: 17:00 to 21:00 every 30 minutes.
  Times that have already passed today cannot be chosen.
- Guests: 1 to 8 (the biggest table has 8 seats).
- The app chooses the table itself: the smallest free table with enough seats, so big tables
  stay free for big families. The guest does not have to understand the floor plan.
- Tables: #1 2 seats Window, #2 4 seats Main Hall, #3 4 seats Courtyard,
  #4 6 seats Family Booth, #5 8 seats VIP Tapchan.
- Busy Friday (the coming Friday): other guests already booked tables #2 and #4 at 19:00,
  and #2, #3, #4 and #5 at 20:00, so a party of 4 finds no table at 20:00.
- Phone: at least 9 digits.
- Bookings are kept in one React Context (`src/context/booking-context.tsx`), in memory.
- "Continue to pre-order" opens the Pre-order screen, a placeholder until Phase 4.

## Context
- Sequence diagram: `chooseSlot` → `findFreeTable` → `isFree`, then the `alt` frame
  [table found] / [no free table].
- Aziza: few steps and big buttons. Guests: "pick a time, and know for sure that my table is booked".
