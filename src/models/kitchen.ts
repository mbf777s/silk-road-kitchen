import type { Booking } from './booking.ts';

// What the chef sees for one booking: each dish and its quantity, and when to start.
export type KitchenTicket = {
  code: string;
  date: string;
  time: string;
  table: number;
  startCooking: string;
  dishes: { name: string; quantity: number }[];
};

// The Kitchen from the sequence diagram. It only keeps the tickets; a kitchen screen comes later.
export class Kitchen {
  tickets: KitchenTicket[] = [];

  receive(booking: Booking): void {
    const preOrder = booking.preOrder;
    if (!preOrder) return;
    this.tickets.push({
      code: booking.code,
      date: booking.date,
      time: booking.time,
      table: booking.table.number,
      startCooking: preOrder.cookingStartTime(booking.time),
      dishes: preOrder.items.map((i) => ({ name: i.menuItem.name, quantity: i.quantity })),
    });
  }

  // A cancelled booking: the chef must not cook it.
  remove(code: string): void {
    this.tickets = this.tickets.filter((t) => t.code !== code);
  }
}
