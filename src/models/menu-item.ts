// MenuItem from the class diagram in docs/uml.

export type Category = 'Mains' | 'Salads' | 'Grill' | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  price: number; // UZS
  prepTimeMin: number;
  description: string;
  imageUrl: string;
}

// 109000 -> "109 000 UZS"
export function formatUZS(amount: number): string {
  return `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} UZS`;
}
