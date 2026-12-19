// Self-check of the booking maths: node --no-warnings scripts/check-models.mjs
import assert from 'node:assert/strict';
import { Booking, Customer, Table } from '../src/models/booking.ts';
import { BookingService } from '../src/models/booking-service.ts';
import { OrderItem, PreOrder } from '../src/models/order.ts';
import { comingFriday, dayLabel, fromMinutes, toMinutes } from '../src/models/time.ts';

const tables = [new Table(1, 2, 'Window'), new Table(2, 4, 'Main Hall'), new Table(3, 4, 'Courtyard'), new Table(5, 8, 'VIP')];
const service = new BookingService(tables);
const day = '2026-12-25';
const other = new Customer('Other', '');

assert.equal(toMinutes('19:00'), 1140);
assert.equal(fromMinutes(-30), '23:30');
assert.equal(dayLabel(day), 'Friday, Dec 25');
assert.equal(comingFriday(new Date(2026, 11, 19)), '2026-12-25');
assert.equal(comingFriday(new Date(2026, 11, 25)), '2026-12-25');

// The smallest table that fits is chosen.
assert.equal(service.findFreeTable(day, '19:00', 2).number, 1);
assert.equal(service.findFreeTable(day, '19:00', 4).number, 2);

// A booked table is not free; the next one is chosen.
const taken = new Booking('SRK-0001', other, tables[1], day, '19:00', 4);
taken.confirm();
assert.equal(tables[1].isFree(day, '19:00'), false);
assert.equal(tables[1].isFree(day, '19:30'), true);
assert.equal(service.findFreeTable(day, '19:00', 4).number, 3);

// No table left for 4 at 19:00 -> null, and other times are suggested.
new Booking('SRK-0002', other, tables[2], day, '19:00', 4).confirm();
new Booking('SRK-0003', other, tables[3], day, '19:00', 8).confirm();
assert.equal(service.findFreeTable(day, '19:00', 4), null);
assert.ok(service.suggestTimes(day, 4).includes('18:30'));
assert.ok(!service.suggestTimes(day, 4).includes('19:00'));

// Cancelling frees the table again.
taken.cancel();
assert.equal(tables[1].isFree(day, '19:00'), true);
assert.equal(other.bookings.length, 3);

// Pre-order: 1 plov + 2 salads (the lab scenario).
const plov = { id: 'plov', name: 'Wedding Plov', category: 'Mains', price: 65000, prepTimeMin: 60, description: '', imageUrl: '' };
const salad = { id: 'achichuk', name: 'Achichuk Salad', category: 'Salads', price: 22000, prepTimeMin: 10, description: '', imageUrl: '' };
const items = [new OrderItem(plov, 1), new OrderItem(salad, 2)];
const preOrder = new PreOrder(items);
assert.equal(items[1].subtotal(), 44000);
assert.equal(preOrder.total(), 109000);
assert.equal(preOrder.maxPrepTime(), 60);
assert.equal(preOrder.cookingStartTime('19:00'), '18:00');
assert.equal(new PreOrder([]).maxPrepTime(), 0);

// Malika's rule: at least 2 hours before the booking.
const fri = new Date(2026, 11, 25, 16, 0);
assert.equal(service.preOrderOpen(day, '18:00', fri), true); // exactly 2 hours
assert.equal(service.preOrderOpen(day, '17:30', fri), false);

// confirmBooking: books a free table, attaches the pre-order, tells the kitchen, returns a code.
const guest = new Customer('Test Guest', '+998900000000');
const code = service.confirmBooking(guest, day, '21:00', 4, items, fri);
assert.match(code, /^SRK-\d{4}$/);
const booking = guest.bookings[0];
assert.equal(booking.status, 'confirmed');
assert.equal(booking.preOrder.total(), 109000);
assert.equal(booking.table.isFree(day, '21:00'), false);
assert.equal(service.kitchen.tickets.length, 1);
assert.equal(service.kitchen.tickets[0].startCooking, '20:00');
assert.deepEqual(service.kitchen.tickets[0].dishes, [{ name: 'Wedding Plov', quantity: 1 }, { name: 'Achichuk Salad', quantity: 2 }]);
assert.throws(() => service.confirmBooking(guest, day, '17:30', 2, items, fri), /2 hours/);

// Without dishes: no pre-order, nothing sent to the kitchen.
service.confirmBooking(guest, day, '17:30', 2, [], fri);
assert.equal(guest.bookings[1].preOrder, null);
assert.equal(service.kitchen.tickets.length, 1);
assert.notEqual(guest.bookings[0].code, guest.bookings[1].code);

// Cancel: the table is free again and the kitchen drops the ticket.
service.cancelBooking(booking);
assert.equal(booking.status, 'cancelled');
assert.equal(booking.table.isFree(day, '21:00'), true);
assert.equal(service.kitchen.tickets.length, 0);

console.log('All model checks passed');
