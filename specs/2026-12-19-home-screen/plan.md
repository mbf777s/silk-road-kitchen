# Plan: Phase 1 — Home screen

1. Clean the template
   1. Run `npm run reset-project` and remove the script from `package.json`.
   2. Add `npm run typecheck` (`tsc --noEmit`).
2. Theme and button
   1. `src/theme/colors.ts`: brand colours, corner radius, soft shadow.
   2. `src/components/PrimaryButton.tsx`: 56 px high, 18 pt bold text; primary and outline styles.
3. Navigation
   1. `src/app/_layout.tsx`: a root `Stack` with the `(tabs)` group, no header.
   2. `src/app/(tabs)/_layout.tsx`: tabs Home, Menu, My Bookings.
   3. Placeholders: `src/app/(tabs)/menu.tsx`, `src/app/(tabs)/bookings.tsx`, `src/app/book.tsx`.
4. Home screen
   1. `src/data/restaurant.ts`: name, opening hours, photo address.
   2. `src/app/(tabs)/index.tsx`: name, hours, photo, short text, the two buttons.
5. Check
   1. `npx tsc --noEmit` passes.
   2. Go through `validation.md` in the browser at phone width.
