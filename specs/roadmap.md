# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu
- [x] Mock data for menu items, following the `MenuItem` class
- [x] Menu screen grouped by category, with photo, name and price in UZS
- [x] Dish details screen

## Phase 3 — Book a table
- [x] Classes `Customer`, `Table`, `Booking` and `BookingService` from the class diagram
- [x] Mock tables, and bookings that already fill some tables on Friday evening
- [x] Book a table screen: day, time and number of guests (`chooseSlot`)
- [x] `findFreeTable` asks every table `isFree(date, time)`: show the free table,
      or "no free table" with other times to choose (the `alt` frame)
- [x] Name and phone of the guest

## Phase 4 — Pre-order
- [x] Classes `PreOrder` and `OrderItem`, with `total()` and `cookingStartTime()`
- [x] Add dishes one by one from the menu and the dish details (the `loop` frame)
- [x] Pre-order screen: dishes, quantities, total in UZS, kitchen start time
- [x] Pre-orders close 2 hours before the booking (Malika's rule)
- [x] Confirm: `BookingService` creates the booking and the pre-order, sends them to
      the `Kitchen` and returns a confirmation code
- [x] Booking confirmed screen

## Phase 5 — My Bookings
- [ ] My bookings screen: code, status, table, day and time, dishes and total
- [ ] Cancel a booking: the status becomes cancelled and the table is free again

Later (not planned yet): online payment, reviews, loyalty points, saving bookings
on the phone, a kitchen screen.
