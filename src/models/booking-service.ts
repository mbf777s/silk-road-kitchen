import { Booking, Customer, Table } from './booking.ts';
import { Kitchen } from './kitchen.ts';
import { OrderItem, PreOrder } from './order.ts';
import { startOf, timeSlots } from './time.ts';

const TWO_HOURS_MS = 2 * 60 * 60 * 1000;

// The BookingService from the sequence diagram: it finds tables and makes bookings.
export class BookingService {
  tables: Table[];
  kitchen = new Kitchen();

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

  // Malika's rule: the kitchen needs pre-orders at least 2 hours before the booking.
  preOrderOpen(date: string, time: string, now: Date): boolean {
    return startOf(date, time).getTime() - now.getTime() >= TWO_HOURS_MS;
  }

  newCode(): string {
    const used = new Set(this.tables.flatMap((t) => t.bookings.map((b) => b.code)));
    let code: string;
    do {
      code = `SRK-${String(Math.floor(1000 + Math.random() * 9000))}`;
    } while (used.has(code));
    return code;
  }

  // Confirm: create the booking and the pre-order, send it to the kitchen, return the code.
  confirmBooking(
    customer: Customer,
    date: string,
    time: string,
    guests: number,
    items: OrderItem[],
    now: Date
  ): string {
    const table = this.findFreeTable(date, time, guests);
    if (!table) throw new Error(`No free table for ${guests} at ${time}`);
    if (items.length > 0 && !this.preOrderOpen(date, time, now)) {
      throw new Error('Pre-orders close 2 hours before the booking');
    }
    const booking = new Booking(this.newCode(), customer, table, date, time, guests);
    if (items.length > 0) booking.preOrder = new PreOrder(items);
    booking.confirm();
    this.kitchen.receive(booking);
    return booking.code;
  }

  cancelBooking(booking: Booking): void {
    booking.cancel(); // the table is free again: isFree() skips cancelled bookings
    this.kitchen.remove(booking.code);
  }
}
