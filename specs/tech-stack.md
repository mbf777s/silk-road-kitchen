# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template |
| Data | Mock data in TypeScript files, no server yet | Menu items and tables are in `src/data/`; the days are the next 7 days from today |
| Saving bookings | In memory (one React Context), lost when the app is closed | Enough for the first version; AsyncStorage later |
| Styling | React Native `StyleSheet` | Colours: cobalt `#1E3A5F`, terracotta `#B45309`, cream `#FAF8F5`; buttons at least 56 px high with 18 pt text |

## Data model
The data model follows the class diagram in `docs/uml/` and lives in `src/models/`:

- `Customer`: `name: string`, `phone: string`, `bookings: Booking[]`
- `Table`: `number: number`, `seats: number`, `zone: string`, `bookings: Booking[]`,
  `isFree(date, time): boolean`
- `Booking`: `code`, `customer`, `table`, `date: string` (YYYY-MM-DD), `time: string` (HH:MM),
  `guests: number`, `status: 'requested' | 'confirmed' | 'cancelled'`, `preOrder: PreOrder | null`,
  `confirm()`, `cancel()`
- `PreOrder` (cannot exist without its booking): `items: OrderItem[]`, `total(): number`,
  `maxPrepTime(): number`, `cookingStartTime(arrival): string`
- `OrderItem`: `menuItem: MenuItem`, `quantity: number`, `subtotal(): number`
- `MenuItem`: `id`, `name`, `category: 'Mains' | 'Salads' | 'Grill' | 'Drinks'`, `price` (UZS),
  `prepTimeMin`, `description`, `imageUrl`

The sequence diagram adds two services:

- `BookingService`: `findFreeTable(date, time, guests): Table | null`,
  `suggestTimes(date, guests): string[]`, and `confirmBooking(...)`, which creates the
  booking and the pre-order, sends the pre-order to the kitchen and returns the confirmation code
- `Kitchen`: `receive(booking)` keeps each dish, its quantity and the cooking start time

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.
- Checks: `npx tsc --noEmit` (types) and `npm run check` (the booking maths).

## What we are not using
- No backend server or database in the first version
- No state library (Redux, Zustand): one React Context is enough
- No React Compiler (on in the Expo template): it caches results and misses changes inside
  our class objects, such as a booking that was cancelled
- No UI kit: our own small components (`PrimaryButton`, `Stepper`, `DishCard`)
- No npm packages beyond the Expo template without asking first
