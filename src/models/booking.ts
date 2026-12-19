// Customer, Table and Booking from the class diagram in docs/uml.
import type { PreOrder } from './order.ts';

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export class Customer {
  name: string;
  phone: string;
  bookings: Booking[] = []; // a customer can make many bookings

  constructor(name: string, phone: string) {
    this.name = name;
    this.phone = phone;
  }
}

export class Table {
  number: number;
  seats: number;
  zone: string;
  bookings: Booking[] = []; // a table can have many bookings at different times

  constructor(number: number, seats: number, zone: string) {
    this.number = number;
    this.seats = seats;
    this.zone = zone;
  }

  isFree(date: string, time: string): boolean {
    return !this.bookings.some((b) => b.date === date && b.time === time && b.status !== 'cancelled');
  }
}

export class Booking {
  code: string;
  customer: Customer; // every booking is made by one customer
  table: Table; // a booking reserves one table
  date: string;
  time: string;
  guests: number;
  status: BookingStatus = 'requested';
  preOrder: PreOrder | null = null; // at most one; it cannot exist without this booking

  constructor(code: string, customer: Customer, table: Table, date: string, time: string, guests: number) {
    this.code = code;
    this.customer = customer;
    this.table = table;
    this.date = date;
    this.time = time;
    this.guests = guests;
    table.bookings.push(this);
    customer.bookings.push(this);
  }

  confirm(): void {
    this.status = 'confirmed';
  }

  cancel(): void {
    this.status = 'cancelled';
  }
}
