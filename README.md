# CampusStore

![CampusStore](docs/screenshots/a5-2-products.png)

**CampusStore** is a campus-essentials browsing app built with **Expo, React Native, TypeScript, and Expo Router**. It presents a clean catalog for stationery, snacks, study gear, bottles, and room essentials.

This repository is the progressive implementation of **five connected assignments**. It is a browsing application only: it does not include authentication, backend APIs, checkout, cart state, quantity management, or persistent storage.

## Features

- Responsive campus-themed home screen
- Controlled search with conditional Clear button and search preview
- Five campus categories displayed from typed local data
- Expo Router tabs and root stack navigation
- Dynamic category route: `category/[id]`
- Invalid-category handling
- Fourteen campus products across five categories
- Category filtering using `categoryId`
- Reusable `CategoryCard` and `ProductCard` components
- Two-column `FlatList` product catalog
- Header with category name and item count
- Empty-catalog and unknown-category states
- Product-specific placeholder alerts
- Image fallbacks for unavailable remote images
- Strict TypeScript checking

## Tech Stack

- Expo SDK 58
- React Native 0.88
- React 19
- TypeScript
- Expo Router
- React Native Safe Area Context
- Native React Native components and `StyleSheet`

No external UI component library or untaught API is used.

## Run the Project

### Install dependencies

```bash
npm install
```

### Start Expo

```bash
npx expo start
```

Then:

- Scan the QR code with Expo Go, or
- Press `a` for Android, `i` for iOS, or `w` for web.

### Type-check

```bash
npm run typecheck
```

### Export for web

```bash
npx expo export --platform web
```

## Navigation Flow

```text
Root Stack
├── (tabs)
│   ├── Home
│   │   └── category/[id]
│   └── Explore
└── category/[id]
    ├── unknown id       -> Category not found
    ├── known id, 0 items -> No products yet
    └── known id with items -> Two-column product catalog
```

Selecting a category from Home pushes `/category/[id]` with the category ID as a route parameter. The Back button returns to the tab navigator.

## Folder Structure

```text
campusstore-mobile/
├── assets/
│   └── images/
│       └── tabIcons/
├── docs/
│   └── screenshots/
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx
│   │   │   ├── index.tsx
│   │   │   └── explore.tsx
│   │   └── category/
│   │       └── [id].tsx
│   ├── components/
│   │   ├── CategoryCard.tsx
│   │   └── ProductCard.tsx
│   └── data/
│       ├── categories.ts
│       └── products.ts
├── app.json
├── package.json
├── tsconfig.json
└── README.md
```

## TypeScript Models

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

`Product.categoryId` references a real `Category.id`. Every product is therefore associated with exactly one category.

# Assignment Work and Screenshot

## Assignment 1 — Foundation

**Concepts:** Expo, `View`, `Text`, `SafeAreaView`, `StyleSheet`, Flexbox, and `ScrollView`.

### Implemented

- CampusStore app identity and tagline
- Campus location shown in a flex row
- Informative search `TextInput`
- Scrollable “Shop by Category” section
- Organized styles with padding, alignment, contrast, and typography
- Safe-area protection

### Screenshots

| Home foundation | Explore tab |
|---|---|
| ![Assignment 1 home](docs/screenshots/a1-1-home.png) | ![Assignment 1 Explore](docs/screenshots/a1-2-explore.png) |

**Submission tag:** `assignment-1`

---

## Assignment 2 — Interactive Home

**Concepts:** `useState`, controlled `TextInput`, conditional rendering, `Pressable`, `Image`, typed data, callbacks, and `map`.

### Implemented

- `searchQuery` state drives the search input
- Clear button appears only for non-empty input
- “Searching for: …” preview appears for a trimmed query
- Search does not filter categories
- Five categories come from `categories.ts`
- Reusable `CategoryCard` receives typed props and a callback
- Category cards use stable IDs and wrap into a two-column grid
- Tapping a category shows its name in an alert

### Screenshots

| Interactive category grid | Search preview |
|---|---|
| ![Assignment 2 home](docs/screenshots/a2-1-home.png) | ![Assignment 2 search](docs/screenshots/a2-2-search.png) |

**Submission tag:** `assignment-2`

---

## Assignment 3 — Category Navigation

**Concepts:** root Stack, tab navigator, Expo Router, `useRouter`, dynamic routes, `useLocalSearchParams`, `find`, optional chaining, and nullish fallback.

### Implemented

- Root Stack containing the tab navigator and category detail route
- Existing Home and Explore tabs
- One shared `category/[id].tsx` dynamic screen
- `useRouter().push` passes the category ID
- `useLocalSearchParams<{ id: string }>()` reads the route parameter
- `categories.find()` resolves the selected category
- Stack title falls back to “Category”
- Invalid IDs display “Category not found”
- Back navigation returns to the tab area

### Screenshots

| Category detail | Invalid category |
|---|---|
| ![Assignment 3 home](docs/screenshots/a3-1-home.png) | ![Assignment 3 detail](docs/screenshots/a3-2-detail.png) |

Additional invalid-route proof:

![Assignment 3 invalid category](docs/screenshots/a3-3-invalid.png)

**Submission tag:** `assignment-3`

---

## Assignment 4 — Typed Products

**Concepts:** typed product arrays, `categoryId` relationships, `filter`, `Image`, `Pressable`, and typed component callbacks.

### Implemented

- Typed `Product` model with numeric prices
- At least two products for every category
- Category products are selected with `filter`
- Reusable `ProductCard` component
- Product name limited to two lines
- Product image, quantity, numeric ₹ price, and ADD control
- ADD alerts with the selected product name
- Unknown categories remain handled separately
- No cart state or persistent storage

### Screenshots

| Home regression | Filtered products |
|---|---|
| ![Assignment 4 home](docs/screenshots/a4-1-home.png) | ![Assignment 4 products](docs/screenshots/a4-2-products.png) |

**Submission tag:** `assignment-4`

---

## Assignment 5 — Final Browsing Experience

**Concepts:** `FlatList`, `renderItem`, `keyExtractor`, `numColumns`, `ListHeaderComponent`, `ListEmptyComponent`, conditional rendering, and safe-area layout.

### Implemented

- `FlatList` replaces the previous ScrollView-and-map product rendering
- Stable product keys using `item.id`
- Two-column catalog with `columnWrapperStyle`
- Header displays the category name and item count
- Valid categories with no products show a dedicated empty state
- Unknown categories show a distinct “Category not found” view
- ADD remains a product-specific placeholder alert
- All A1–A4 behavior is preserved

### Screenshots

| Two-column product catalog | Empty category state |
|---|---|
| ![Assignment 5 home](docs/screenshots/a5-1-home.png) | ![Assignment 5 products](docs/screenshots/a5-2-products.png) |

| Invalid category state | Valid empty catalog state |
|---|---|
| ![Assignment 5 invalid category](docs/screenshots/a5-3-invalid.png) | ![Assignment 5 empty state](docs/screenshots/a5-4-empty.png) |

**Submission tag:** `assignment-5`

## Contributors

- [Samarth1-glitch](https://github.com/Samarth1-glitch) — Samarth Patil

# Test Scenarios

| Scenario | Steps | Expected result |
|---|---|---|
| App launch | Open CampusStore | Header, search field, category grid, and category section are visible |
| Search text | Enter `pens` | Clear button appears and “Searching for: pens” is shown; categories are not filtered |
| Whitespace search | Enter only spaces | Clear button appears; search preview is hidden |
| Clear search | Press Clear | Input and search preview are cleared |
| Category navigation | Tap a category | Matching category title and only its products are displayed |
| ADD action | Press ADD on a product | Alert contains that product name and says “Cart is coming soon.” |
| Tab navigation | Go back, switch between tabs | Home and Explore remain available |
| Invalid route | Open `/category/999` | “Category not found” is shown |
| Empty catalog | Use a known category with no product entries | “No products yet” and an item count of `0 items` are shown |

## Verifying an Invalid Route

In Expo Go, open a URL similar to:

```bash
npx uri-scheme open "exp://192.168.1.5:8081/--/category/999" --android
```

On web, open:

```text
/category/999
```


## Milestone Tags

The repository uses one tag for each assignment:

```text
assignment-1
assignment-2
assignment-3
assignment-4
assignment-5
```
