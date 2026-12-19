// Self-check of the booking maths: node --no-warnings scripts/check-models.mjs
import assert from 'node:assert/strict';
import { Booking, Customer, Table } from '../src/models/booking.ts';
import { BookingService } from '../src/models/booking-service.ts';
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

console.log('All model checks passed');
