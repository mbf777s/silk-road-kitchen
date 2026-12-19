# Plan: Phase 2 — Menu

1. Data model and data
   1. `src/models/menu-item.ts`: `Category`, `MenuItem` and `formatUZS()`.
   2. `src/data/menu.ts`: the 5 dishes and the order of the categories.
2. Menu screen
   1. `src/components/DishCard.tsx`: photo, name, description, price, cooking time; the whole card is a button.
   2. `src/app/(tabs)/menu.tsx`: a heading per category with its dishes.
3. Dish details
   1. `src/app/dish/[id].tsx`: reads the `id`, shows the dish, "Back" returns to the menu.
4. Check
   1. `npx tsc --noEmit` passes.
   2. Go through `validation.md` at phone width.
