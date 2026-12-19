import { Booking, Customer, Table } from '@/models/booking';
import { comingFriday } from '@/models/time';

export function makeTables(): Table[] {
  return [
    new Table(1, 2, 'Window'),
    new Table(2, 4, 'Main Hall'),
    new Table(3, 4, 'Courtyard'),
    new Table(4, 6, 'Family Booth'),
    new Table(5, 8, 'VIP Tapchan'),
  ];
}

// Other guests have already booked the busy Friday evening (not shown in My Bookings).
export function addOtherGuestsBookings(tables: Table[], now: Date): void {
  const friday = comingFriday(now);
  const other = new Customer('Other guest', '');
  const taken: [string, number[]][] = [
    ['19:00', [2, 4]],
    ['20:00', [2, 3, 4, 5]],
  ];
  let n = 1;
  for (const [time, numbers] of taken) {
    for (const number of numbers) {
      const table = tables.find((t) => t.number === number)!;
      new Booking(`SRK-000${n++}`, other, table, friday, time, table.seats).confirm();
    }
  }
}
