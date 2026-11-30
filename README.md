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
