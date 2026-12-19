// OrderItem and PreOrder from the class diagram in docs/uml.
import type { MenuItem } from './menu-item.ts';
import { fromMinutes, toMinutes } from './time.ts';

export class OrderItem {
  menuItem: MenuItem; // the same menu item can appear in many order items
  quantity: number;

  constructor(menuItem: MenuItem, quantity: number) {
    this.menuItem = menuItem;
    this.quantity = quantity;
  }

  subtotal(): number {
    return this.menuItem.price * this.quantity;
  }
}

export class PreOrder {
  items: OrderItem[]; // one or more

  constructor(items: OrderItem[]) {
    this.items = items;
  }

  total(): number {
    return this.items.reduce((sum, item) => sum + item.subtotal(), 0);
  }

  // Dishes cook at the same time, so the slowest one decides when to start.
  maxPrepTime(): number {
    return Math.max(0, ...this.items.map((item) => item.menuItem.prepTimeMin));
  }

  cookingStartTime(arrival: string): string {
    return fromMinutes(toMinutes(arrival) - this.maxPrepTime());
  }
}
