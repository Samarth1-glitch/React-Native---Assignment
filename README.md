# CampusStore

A campus-essentials browsing app built with Expo, React Native, TypeScript and Expo Router.
It is a browsing interface only, with no checkout.

## Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` (Android emulator) or `i` (iOS simulator).
The project uses Expo SDK 58. If Expo Go reports an incompatible version, install the
SDK 58 build from https://expo.dev/go.

## Milestones

### Assignment 1: Home shell
Static Home screen with a row header (name, tagline, location), a search field and a
scrollable "Shop by Category" introduction. Home and Explore tabs.

### Assignment 2: Interactive Home and category grid
Controlled search with a Clear button and a "Searching for" preview (no filtering). A
typed `categories` array drives a two-column grid of reusable `CategoryCard`s. Tapping a
card shows its name in an alert.

Category and product images are [Twemoji](https://github.com/jdecked/twemoji) graphics,
licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

### Assignment 3: Category navigation
A root Stack holds the tab navigator and one dynamic screen, `category/[id]`. Tapping a
category opens it. An unknown ID shows "Category not found".

### Assignment 4: Products and reusable cards
A typed `products` array links each item to a category through `categoryId`. The category
screen filters it and renders `ProductCard`s. ADD shows a "cart is coming soon" alert.

### Assignment 5: Complete browsing experience
The product list is now a two-column `FlatList` with a title and item count header. A valid
category with no products and an unknown category ID show different messages. As optional
polish, images that fail to load show a text fallback.

## Navigation flow

```
Root Stack
├── (tabs)
│   ├── Home ── tap a category ──► category/[id]
│   └── Explore
└── category/[id]   (Back returns to the tabs)
      ├── unknown id          → "Category not found"
      ├── known id, 0 items   → "No products yet"
      └── known id with items → two-column product list; ADD shows an alert
```

## Folder tree

```
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
```

## TypeScript models

```ts
type Category = { id: string; name: string; image: string };

type Product = {
  id: string;
  categoryId: string; // matches Category.id
  name: string;
  price: number;      // ₹ is added in the UI
  quantity: string;
  image: string;
};
```

## Test scenarios

| # | Steps | Expected result |
|---|---|---|
| 1 | Open the app | Header, search and category grid are visible |
| 2 | Type `pens` in search | Clear button and "Searching for: pens" appear; categories are not filtered |
| 3 | Type only spaces | Clear button appears; no preview |
| 4 | Tap Clear | Input and preview are cleared |
| 5 | Tap each category | Matching title, and only that category's products |
| 6 | Tap ADD | Alert shows that product's name and "Cart is coming soon." |
| 7 | Go back, then switch tabs | Home and Explore work |
| 8 | Open `/category/999` | "Category not found"; Back returns to Home |
| 9 | Temporarily set `categoryProducts` to `[]` (steps below) | "No products yet" and "0 items" |

For scenario 8 in Expo Go, replace the address with your own from `npx expo start`:

```bash
npx uri-scheme open "exp://192.168.1.5:8081/--/category/999" --android   # or --ios
```

This needs a connected Android device or emulator, or an iOS simulator. In a browser
(`npm run web`), add `/category/999` to the local address.

For scenario 9, in `src/app/category/[id].tsx` change the filter line to
`const categoryProducts: Product[] = [];`, check the screen, then undo the change.

## Screenshots

These are captured from the web build in a 390 × 844 browser window, not from a phone.
For the captures, the web preview's tab bar was moved to the bottom, and images were
served from local copies of the same files.

| Milestone | Screen 1 | Screen 2 |
|---|---|---|
| 1 | <img src="docs/screenshots/a1-1-home.png" width="220"> | <img src="docs/screenshots/a1-2-explore.png" width="220"> |
| 2 | <img src="docs/screenshots/a2-1-home.png" width="220"> | <img src="docs/screenshots/a2-2-search.png" width="220"> |
| 3 | <img src="docs/screenshots/a3-2-detail.png" width="220"> | <img src="docs/screenshots/a3-3-invalid.png" width="220"> |
| 4 | <img src="docs/screenshots/a4-1-home.png" width="220"> | <img src="docs/screenshots/a4-2-products.png" width="220"> |
| 5 | <img src="docs/screenshots/a5-2-products.png" width="220"> | <img src="docs/screenshots/a5-4-empty.png" width="220"> |
