# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu
- [ ] Mock data for menu items, following the `MenuItem` class
- [ ] Menu screen grouped by category, with photo, name and price in UZS
- [ ] Dish details screen

## Phase 3 — Book a table
- [ ] Classes `Customer`, `Table`, `Booking` and `BookingService` from the class diagram
- [ ] Mock tables, and bookings that already fill some tables on Friday evening
- [ ] Book a table screen: day, time and number of guests (`chooseSlot`)
- [ ] `findFreeTable` asks every table `isFree(date, time)`: show the free table,
      or "no free table" with other times to choose (the `alt` frame)
- [ ] Name and phone of the guest

## Phase 4 — Pre-order
- [ ] Classes `PreOrder` and `OrderItem`, with `total()` and `cookingStartTime()`
- [ ] Add dishes one by one from the menu and the dish details (the `loop` frame)
- [ ] Pre-order screen: dishes, quantities, total in UZS, kitchen start time
- [ ] Pre-orders close 2 hours before the booking (Malika's rule)
- [ ] Confirm: `BookingService` creates the booking and the pre-order, sends them to
      the `Kitchen` and returns a confirmation code
- [ ] Booking confirmed screen

## Phase 5 — My Bookings
- [ ] My bookings screen: code, status, table, day and time, dishes and total
- [ ] Cancel a booking: the status becomes cancelled and the table is free again

Later (not planned yet): online payment, reviews, loyalty points, saving bookings
on the phone, a kitchen screen.
