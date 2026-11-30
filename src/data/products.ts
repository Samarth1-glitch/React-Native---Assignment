export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

// Images: Twemoji (CC BY 4.0), https://github.com/jdecked/twemoji
const ICONS = 'https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/72x72';

export const products: Product[] = [
  { id: 'p1', categoryId: 'stationery', name: 'Ruled Notebook Set', price: 120, quantity: 'Pack of 3', image: `${ICONS}/1f4d3.png` },
  { id: 'p2', categoryId: 'stationery', name: 'Smooth Gel Pens', price: 60, quantity: 'Pack of 5', image: `${ICONS}/1f58a.png` },
  { id: 'p3', categoryId: 'stationery', name: 'Pastel Highlighters', price: 90, quantity: 'Set of 4', image: `${ICONS}/1f58d.png` },
  { id: 'p4', categoryId: 'snacks', name: 'Oat and Raisin Cookies', price: 45, quantity: '150 g', image: `${ICONS}/1f36a.png` },
  { id: 'p5', categoryId: 'snacks', name: 'Roasted Salted Peanuts', price: 40, quantity: '200 g', image: `${ICONS}/1f95c.png` },
  { id: 'p6', categoryId: 'snacks', name: 'Masala Popcorn', price: 35, quantity: '80 g', image: `${ICONS}/1f37f.png` },
  { id: 'p7', categoryId: 'study-gear', name: 'Scientific Calculator', price: 650, quantity: '1 unit', image: `${ICONS}/1f9ee.png` },
  { id: 'p8', categoryId: 'study-gear', name: 'Wired Study Headphones', price: 499, quantity: '1 unit', image: `${ICONS}/1f3a7.png` },
  { id: 'p9', categoryId: 'study-gear', name: 'Water-Resistant Laptop Backpack with Padded Straps', price: 899, quantity: '25 L', image: `${ICONS}/1f392.png` },
  { id: 'p10', categoryId: 'bottles', name: 'Insulated Steel Flask', price: 549, quantity: '500 ml', image: `${ICONS}/1f375.png` },
  { id: 'p11', categoryId: 'bottles', name: 'Everyday Sipper Bottle', price: 199, quantity: '750 ml', image: `${ICONS}/1f964.png` },
  { id: 'p12', categoryId: 'room-essentials', name: 'LED Desk Lamp', price: 599, quantity: '1 unit', image: `${ICONS}/1f4a1.png` },
  { id: 'p13', categoryId: 'room-essentials', name: '4-Socket Extension Board', price: 299, quantity: '2 m cord', image: `${ICONS}/1f50c.png` },
  { id: 'p14', categoryId: 'room-essentials', name: 'Twin-Bell Alarm Clock', price: 249, quantity: '1 unit', image: `${ICONS}/23f0.png` },
];
