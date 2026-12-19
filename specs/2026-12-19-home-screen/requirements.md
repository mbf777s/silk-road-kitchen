# Requirements: Phase 1 — Home screen

## Scope
- Remove the example code of the Expo template with `npm run reset-project`.
- A tab bar with three tabs: **Home**, **Menu** and **My Bookings**. Menu and My Bookings
  show a short placeholder until their phases are built.
- The Home screen as in `docs/wireframes/`: the name "Silk Road Kitchen", a photo of plov,
  "Open daily 11:00–23:00", a short line on why to pre-order, and two buttons:
  "Book a table" and "View menu".

## Decisions
- Expo Router with a root `Stack` (in `src/app/_layout.tsx`) that holds the `(tabs)` group,
  so later screens (dish details, book a table) open above the tab bar.
- Tabs are text only, as in the wireframe: large labels, the active tab in cobalt.
- "View menu" opens the Menu tab. "Book a table" opens the Book a table screen, which is
  a placeholder until Phase 3.
- Colours and button sizes come from `specs/tech-stack.md`: buttons at least 56 px high
  with 18 pt text, for Aziza's parents.
- The photo is "Farg'onacha osh" from Wikimedia Commons (CC0), credited in `docs/photo-credits.md`.

## Context
- Mission: guests book and pre-order so the plov is ready when they sit down.
- Not in this phase: menu data, booking, pre-order.
