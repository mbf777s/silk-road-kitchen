# Validation: Phase 1 — Home screen

The phase can be merged when all of these hold:

- [x] `npx tsc --noEmit` shows no errors.
- [x] `npx expo start`, press `w`: the app opens on the Home screen with no red error screen.
- [x] Home shows "Silk Road Kitchen", "Open daily 11:00–23:00", the plov photo and the
      buttons "Book a table" and "View menu".
- [x] Both buttons are at least 56 px high with 18 pt text.
- [x] The tab bar shows Home, Menu and My Bookings; tapping each opens its screen.
- [x] "View menu" opens the Menu tab; "Book a table" opens the Book a table screen.
- [x] No example code of the template is left (`src/app` has only our screens).
- [x] On a 390 px wide screen nothing is cut off.
