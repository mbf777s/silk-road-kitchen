import { Category, MenuItem } from '@/models/menu-item';

// Photos: Wikimedia Commons (CC licenses), credits in docs/photo-credits.md.
const commons = (path: string) =>
  `https://thumb.wikimedia.org/wikipedia/commons/thumb/${path}`;

export const menu: MenuItem[] = [
  {
    id: 'plov',
    name: 'Wedding Plov',
    category: 'Mains',
    price: 65000,
    prepTimeMin: 60,
    description:
      'Rice slow-cooked in a kazan with lamb, yellow carrots, chickpeas and a whole head of garlic.',
    imageUrl: commons(
      'c/c7/Pilaf_of_Uzbekistan%2C_Yerevan.jpg/960px-Pilaf_of_Uzbekistan%2C_Yerevan.jpg'
    ),
  },
  {
    id: 'achichuk',
    name: 'Achichuk Salad',
    category: 'Salads',
    price: 22000,
    prepTimeMin: 10,
    description: 'Thin-sliced tomatoes and sweet onion with salt and black pepper. Made to go with plov.',
    imageUrl: commons('b/ba/Shakarab.jpg/960px-Shakarab.jpg'),
  },
  {
    id: 'shashlik',
    name: 'Lamb Shashlik',
    category: 'Grill',
    price: 48000,
    prepTimeMin: 25,
    description: 'Lamb skewers grilled over charcoal, served with raw onion and fresh non bread.',
    imageUrl: commons(
      '5/57/Jumbo_kebab_at_Xinjiang_Restaurant_%2820141121184744%29.JPG/960px-Jumbo_kebab_at_Xinjiang_Restaurant_%2820141121184744%29.JPG'
    ),
  },
  {
    id: 'samsa',
    name: 'Tandyr Samsa',
    category: 'Mains',
    price: 26000,
    prepTimeMin: 20,
    description: 'Flaky pastry filled with lamb and onion, baked on the wall of a clay tandyr oven.',
    imageUrl: commons('5/55/Samsa_of_Khiva.jpg/960px-Samsa_of_Khiva.jpg'),
  },
  {
    id: 'kokchoy',
    name: 'Kok Choy (Pot)',
    category: 'Drinks',
    price: 15000,
    prepTimeMin: 5,
    description: 'A pot of green tea for the table, poured into piyola bowls.',
    imageUrl: commons(
      'f/f2/Teapot_and_teacups_adorned_with_uzbek_traditional_motifs.jpg/960px-Teapot_and_teacups_adorned_with_uzbek_traditional_motifs.jpg'
    ),
  },
];

// The order of the headings on the Menu screen.
export const categories: Category[] = ['Mains', 'Salads', 'Grill', 'Drinks'];
