import { createContext, ReactNode, useContext, useState } from 'react';
import { addOtherGuestsBookings, makeTables } from '@/data/tables';
import { BookingService } from '@/models/booking-service';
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
  draft: Draft;
  setDraft: (change: Partial<Draft>) => void;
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
  const [draft, setDraftState] = useState<Draft>(() => ({
    date: comingFriday(new Date()),
    time: null,
    guests: 2,
    name: '',
    phone: '',
  }));
  const setDraft = (change: Partial<Draft>) => setDraftState((d) => ({ ...d, ...change }));

  return <BookingContext.Provider value={{ service, draft, setDraft }}>{children}</BookingContext.Provider>;
}

export function useBooking(): BookingState {
  const state = useContext(BookingContext);
  if (!state) throw new Error('useBooking must be used inside BookingProvider');
  return state;
}
