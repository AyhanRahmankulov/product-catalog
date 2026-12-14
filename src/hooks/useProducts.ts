import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/products';
import type { Product, SortOption } from '../types';

interface Params {
  page: number;
  search: string;
  category: string;
  sort: SortOption;
}

export function useProducts({ page, search, category, sort }: Params) {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    fetchProducts({ page, search, category, sort }, controller.signal)
      .then((data) => {
        setProducts(data.products);
        setTotal(data.total);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : 'Something went wrong');
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [page, search, category, sort, reloadKey]);

  return { products, total, isLoading, error, retry: () => setReloadKey((k) => k + 1) };
}
