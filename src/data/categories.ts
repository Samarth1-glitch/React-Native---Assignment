export type Category = {
  id: string;
  name: string;
  image: string;
};

// Images: Twemoji (CC BY 4.0), https://github.com/jdecked/twemoji
const ICONS = 'https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/72x72';

export const categories: Category[] = [
  { id: 'stationery', name: 'Stationery', image: `${ICONS}/270f.png` },
  { id: 'snacks', name: 'Snacks', image: `${ICONS}/1f36a.png` },
  { id: 'study-gear', name: 'Study Gear', image: `${ICONS}/1f4da.png` },
  { id: 'bottles', name: 'Bottles', image: `${ICONS}/1f964.png` },
  { id: 'room-essentials', name: 'Room Essentials', image: `${ICONS}/1f6cf.png` },
];
