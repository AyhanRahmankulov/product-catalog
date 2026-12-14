import type { Category, ProductsResponse, SortOption } from '../types';

// Free fake REST API: https://dummyjson.com/docs/products
const BASE_URL = 'https://dummyjson.com/products';
const FIELDS = 'id,title,description,price,discountPercentage,rating,stock,brand,category,thumbnail';

export const PAGE_SIZE = 12;

interface Query {
  page: number;
  search: string;
  category: string;
  sort: SortOption;
}

const SORT_PARAMS: Record<SortOption, Record<string, string>> = {
  default: {},
  'price-asc': { sortBy: 'price', order: 'asc' },
  'price-desc': { sortBy: 'price', order: 'desc' },
  'rating-desc': { sortBy: 'rating', order: 'desc' },
};

export async function fetchProducts(
  { page, search, category, sort }: Query,
  signal?: AbortSignal,
): Promise<ProductsResponse> {
  const params = new URLSearchParams({
    limit: String(PAGE_SIZE),
    skip: String((page - 1) * PAGE_SIZE),
    select: FIELDS,
    ...SORT_PARAMS[sort],
  });

  let url = BASE_URL;
  if (search) {
    url += '/search';
    params.set('q', search);
  } else if (category) {
    url += `/category/${encodeURIComponent(category)}`;
  }

  const res = await fetch(`${url}?${params}`, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json() as Promise<ProductsResponse>;
}

export async function fetchCategories(signal?: AbortSignal): Promise<Category[]> {
  const res = await fetch(`${BASE_URL}/categories`, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json() as Promise<Category[]>;
}
