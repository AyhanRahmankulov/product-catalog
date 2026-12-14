import { useState } from 'react';
import { Toolbar } from './components/Toolbar';
import { ProductCard } from './components/ProductCard';
import { Pagination } from './components/Pagination';
import { CartDrawer } from './components/CartDrawer';
import { CartProvider, useCart } from './context/CartContext';
import { useProducts } from './hooks/useProducts';
import { useDebounce } from './hooks/useDebounce';
import { PAGE_SIZE } from './api/products';
import type { SortOption } from './types';

function Catalog() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState<SortOption>('default');
  const [page, setPage] = useState(1);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const debouncedSearch = useDebounce(search.trim(), 400);
  const { totalCount } = useCart();

  const { products, total, isLoading, error, retry } = useProducts({
    page,
    search: debouncedSearch,
    category,
    sort,
  });
  const totalPages = Math.ceil(total / PAGE_SIZE);

  // any filter change brings the user back to the first page
  const withReset =
    <T,>(setter: (v: T) => void) =>
    (value: T) => {
      setter(value);
      setPage(1);
    };

  const changePage = (p: number) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <header className="app__header">
        <h1>Product Catalog</h1>
        <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
          🛒 Cart
          {totalCount > 0 && <span className="cart-btn__count">{totalCount}</span>}
        </button>
      </header>

      <Toolbar
        search={search}
        category={category}
        sort={sort}
        onSearchChange={withReset(setSearch)}
        onCategoryChange={withReset(setCategory)}
        onSortChange={withReset(setSort)}
      />

      {error ? (
        <div className="state state--error" role="alert">
          <p>Could not load products: {error}</p>
          <button className="btn btn--primary" onClick={retry}>
            Try again
          </button>
        </div>
      ) : isLoading ? (
        <div className="grid" aria-busy="true">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="product product--skeleton" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="state">
          <p>Nothing found for “{debouncedSearch}”</p>
        </div>
      ) : (
        <>
          <p className="results">
            {total} products · page {page} of {totalPages}
          </p>
          <div className="grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </>
      )}

      <Pagination page={page} totalPages={totalPages} onChange={changePage} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      <footer className="app__footer">
        Data: <a href="https://dummyjson.com" target="_blank" rel="noreferrer">DummyJSON</a> ·
        demo project, no real payments
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Catalog />
    </CartProvider>
  );
}
