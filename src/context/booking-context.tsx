import { createContext, ReactNode, useContext, useState } from 'react';
import { addOtherGuestsBookings, makeTables } from '@/data/tables';
import { Customer, Table } from '@/models/booking';
import { BookingService } from '@/models/booking-service';
import { MenuItem } from '@/models/menu-item';
import { OrderItem } from '@/models/order';
import { comingFriday } from '@/models/time';

// What the guest has chosen on "Book a table", before the booking exists.
export type Draft = {
  date: string;
  time: string | null;
  guests: number;
  name: string;
  phone: string;
};

type BookingState = {
  service: BookingService;
  guest: Customer; // the person using this phone; My bookings lists guest.bookings
  draft: Draft;
  setDraft: (change: Partial<Draft>) => void;
  draftTable: Table | null; // findFreeTable for the chosen day, time and guests
  draftReady: boolean; // a table is found and the name and phone are filled in
  cart: OrderItem[];
  addToCart: (item: MenuItem, quantity: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  confirm: (withDishes: boolean) => string; // returns the confirmation code
  refresh: () => void; // redraw after a booking object changed (e.g. cancel)
};

const BookingContext = createContext<BookingState | null>(null);

function createService(): BookingService {
  const tables = makeTables();
  addOtherGuestsBookings(tables, new Date());
  return new BookingService(tables);
}

// One place for the app's data, shared by all screens. In memory only (see specs/tech-stack.md).
export function BookingProvider({ children }: { children: ReactNode }) {
  const [service] = useState(createService);
  const [guest] = useState(() => new Customer('', ''));
  const [, setVersion] = useState(0);
  const refresh = () => setVersion((v) => v + 1);
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [draft, setDraftState] = useState<Draft>(() => ({
    date: comingFriday(new Date()),
    time: null,
    guests: 2,
    name: '',
    phone: '',
  }));
  const setDraft = (change: Partial<Draft>) => setDraftState((d) => ({ ...d, ...change }));

  // chooseSlot -> findFreeTable, as in the sequence diagram
  const draftTable = draft.time ? service.findFreeTable(draft.date, draft.time, draft.guests) : null;
  const draftReady =
    draftTable !== null && draft.name.trim().length > 0 && draft.phone.replace(/\D/g, '').length >= 9;

  const addToCart = (item: MenuItem, quantity: number) =>
    setCart((items) => {
      const found = items.find((i) => i.menuItem.id === item.id);
      if (!found) return [...items, new OrderItem(item, quantity)];
      return items.map((i) => (i === found ? new OrderItem(item, i.quantity + quantity) : i));
    });

  const setQuantity = (id: string, quantity: number) =>
    setCart((items) =>
      quantity <= 0
        ? items.filter((i) => i.menuItem.id !== id)
        : items.map((i) => (i.menuItem.id === id ? new OrderItem(i.menuItem, quantity) : i))
    );

  const confirm = (withDishes: boolean) => {
    if (!draft.time) throw new Error('Choose a time first');
    guest.name = draft.name.trim();
    guest.phone = draft.phone.trim();
    const code = service.confirmBooking(guest, draft.date, draft.time, draft.guests, withDishes ? cart : [], new Date());
    if (withDishes) setCart([]);
    setDraft({ time: null });
    refresh();
    return code;
  };

  return (
    <BookingContext.Provider
      value={{ service, guest, draft, setDraft, draftTable, draftReady, cart, addToCart, setQuantity, confirm, refresh }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingState {
  const state = useContext(BookingContext);
  if (!state) throw new Error('useBooking must be used inside BookingProvider');
  return state;
}
