# Requirements: Phase 2 — Menu

## Scope
- Mock data for 5 menu items, following the `MenuItem` class of the class diagram:
  `id`, `name`, `category`, `price` (UZS), `prepTimeMin`, `description`, `imageUrl`.
- The Menu tab lists the dishes grouped by category (Mains, Salads, Grill, Drinks).
  Each dish shows its photo, name, a short description, the price in UZS and the cooking time.
- Tapping a dish opens Dish details: a large photo, category, name, price, cooking time,
  description and a "Back" button. The tab bar is hidden on this screen.

## Decisions
- Dishes and prices (from the restaurant):
  Wedding Plov (Mains, 65 000 UZS, 60 min), Tandyr Samsa (Mains, 26 000, 20 min),
  Achichuk Salad (Salads, 22 000, 10 min), Lamb Shashlik (Grill, 48 000, 25 min),
  Kok Choy, a pot of green tea (Drinks, 15 000, 5 min).
- Prices are written with a space between thousands: "65 000 UZS".
- Photos come from Wikimedia Commons, credited in `docs/photo-credits.md`.
- Dish details is a screen of the root stack (`src/app/dish/[id].tsx`), so it opens above the tabs.
- "Add to pre-order" comes in Phase 4, not here.

## Context
- Guests asked to "see the menu with photos and prices".
- Aziza: clear prices in UZS, big text.
