import { useEffect, useState } from 'react';
import { fetchCategories } from '../api/products';
import type { Category, SortOption } from '../types';

interface Props {
  search: string;
  category: string;
  sort: SortOption;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOption) => void;
}

export function Toolbar({
  search,
  category,
  sort,
  onSearchChange,
  onCategoryChange,
  onSortChange,
}: Props) {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    fetchCategories(controller.signal)
      .then(setCategories)
      .catch(() => {
        // categories are optional — the catalog still works without them
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="toolbar">
      <input
        className="input toolbar__search"
        type="search"
        placeholder="Search products…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <select
        className="input"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        disabled={Boolean(search)}
        title={search ? 'Clear the search to filter by category' : undefined}
        aria-label="Category"
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.name}
          </option>
        ))}
      </select>
      <select
        className="input"
        value={sort}
        onChange={(e) => onSortChange(e.target.value as SortOption)}
        aria-label="Sort"
      >
        <option value="default">Recommended</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="rating-desc">Top rated</option>
      </select>
    </div>
  );
}
