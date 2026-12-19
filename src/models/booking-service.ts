import { Table } from './booking.ts';
import { timeSlots } from './time.ts';

// The BookingService from the sequence diagram: it finds tables for the app.
export class BookingService {
  tables: Table[];

  constructor(tables: Table[]) {
    // Smallest tables first, so big tables stay free for big families.
    this.tables = [...tables].sort((a, b) => a.seats - b.seats || a.number - b.number);
  }

  findFreeTable(date: string, time: string, guests: number): Table | null {
    return this.tables.find((t) => t.seats >= guests && t.isFree(date, time)) ?? null;
  }

  // Other times on the same day that still have a table for this party.
  suggestTimes(date: string, guests: number, notBefore?: (time: string) => boolean): string[] {
    return timeSlots.filter(
      (time) => (!notBefore || notBefore(time)) && this.findFreeTable(date, time, guests) !== null
    );
  }
}
