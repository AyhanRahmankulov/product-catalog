# 🛍️ Product Catalog

Online store catalog built with **React + TypeScript** and the [DummyJSON](https://dummyjson.com) REST API.

**🔗 Live demo:** https://ayhanrahmankulov.github.io/product-catalog/

## Features

- Products loaded from a REST API with **server-side pagination**
- Search (debounced), category filter and sorting by price / rating
- Cart built with **Context API + `useReducer`**: add, change quantity, remove, clear
- Stock limits, discounts and total price
- Cart is saved in `localStorage`
- Loading skeletons, empty and error states
- Slide-out cart drawer (closes on `Esc` or overlay click)
- Responsive grid layout

## Tech stack

React 18 · TypeScript · Vite · Context API · useReducer · REST API · CSS · GitHub Actions + GitHub Pages

## Project structure

```
src/
├── api/          # products.ts — requests to DummyJSON
├── components/   # Toolbar, ProductCard, Pagination, CartDrawer
├── context/      # CartContext — cart state with useReducer
├── hooks/        # useProducts, useDebounce
├── utils/        # price formatting
├── types.ts
└── App.tsx
```

## Run locally

```bash
npm install
npm run dev
```

---

🇷🇺 Каталог интернет-магазина на React и TypeScript: товары из REST API, поиск, фильтры, сортировка, пагинация и корзина на Context API + useReducer.
