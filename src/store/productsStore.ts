import { create } from 'zustand';
import { toast } from 'react-toastify';
import { productService } from '../services/product';
import { AppConfig } from '../shared/config/app.config';
import type { Product, ProductSortField, ProductFilters, SortOrder } from '../shared/types';

const emptyFilters: ProductFilters = {
  category: '',
  priceMin: '',
  priceMax: '',
  ratingMin: '',
};

interface ProductsState {
  products: Product[];
  total: number;
  page: number;
  limit: number;
  loading: boolean;
  error: string | null;
  search: string;
  sortBy: ProductSortField | undefined;
  sortOrder: SortOrder | undefined;
  filters: ProductFilters;
  categories: string[];
}

interface ProductsActions {
  init: () => void;
  setPage: (page: number) => void;
  setSearch: (search: string) => void;
  toggleSort: (field: ProductSortField) => void;
  loadProducts: () => Promise<void>;
  loadCategories: () => Promise<void>;
  addProduct: (product: Product) => void;
  updateProduct: (id: number, data: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  deleteProducts: (ids: number[]) => void;
  setFilters: (filters: ProductFilters) => void;
  resetFilters: () => void;
}

type ProductsStore = ProductsState & ProductsActions;

function hasClientFilters(filters: ProductFilters): boolean {
  return !!(filters.priceMin || filters.priceMax || filters.ratingMin);
}

function applyClientFilters(products: Product[], filters: ProductFilters): Product[] {
  const priceMin = filters.priceMin ? Number(filters.priceMin) : null;
  const priceMax = filters.priceMax ? Number(filters.priceMax) : null;
  const ratingMin = filters.ratingMin ? Number(filters.ratingMin) : null;

  return products.filter((p) => {
    if (priceMin !== null && p.price < priceMin) return false;
    if (priceMax !== null && p.price > priceMax) return false;
    if (ratingMin !== null && p.rating < ratingMin) return false;
    return true;
  });
}

let initialized = false;

export const useProductsStore = create<ProductsStore>((set, get) => ({
  products: [],
  total: 0,
  page: 1,
  limit: AppConfig.PRODUCTS_PER_PAGE,
  loading: false,
  error: null,
  search: '',
  sortBy: undefined,
  sortOrder: undefined,
  filters: { ...emptyFilters },
  categories: [],

  init: () => {
    if (initialized) return;
    initialized = true;
    get().loadProducts();
    get().loadCategories();
  },

  setPage: (page) => {
    set({ page });
    get().loadProducts();
  },

  setSearch: (search) => {
    set({ search, page: 1 });
    get().loadProducts();
  },

  toggleSort: (field) => {
    const { sortBy, sortOrder } = get();
    const newOrder: SortOrder = sortBy === field && sortOrder === 'asc' ? 'desc' : 'asc';
    set({ sortBy: field, sortOrder: newOrder });
    get().loadProducts();
  },

  setFilters: (filters) => {
    set({ filters, page: 1 });
    get().loadProducts();
  },

  resetFilters: () => {
    set({ filters: { ...emptyFilters }, page: 1 });
    get().loadProducts();
  },

  loadProducts: async () => {
    const { page, limit, sortBy, sortOrder, search, filters } = get();
    set({ loading: true, error: null });

    try {
      const needsClientFilter = hasClientFilters(filters);

      const data = await productService.fetchProducts({
        limit: needsClientFilter ? 0 : limit,
        skip: needsClientFilter ? 0 : (page - 1) * limit,
        sortBy,
        order: sortOrder,
        search,
        category: filters.category || undefined,
      });

      if (needsClientFilter) {
        const filtered = applyClientFilters(data.products, filters);
        const paged = filtered.slice((page - 1) * limit, page * limit);
        set({ products: paged, total: filtered.length });
      } else {
        set({ products: data.products, total: data.total });
      }
    } catch (error) {
      console.error('Failed to load products:', error);
      toast.error('Не удалось загрузить товары');
      set({ products: [], total: 0, error: 'load_failed' });
    } finally {
      set({ loading: false });
    }
  },

  loadCategories: async () => {
    try {
      const categories = await productService.fetchCategories();
      set({ categories });
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  },

  addProduct: (product) => {
    set((state) => ({
      products: [product, ...state.products],
      total: state.total + 1,
    }));
  },

  updateProduct: (id, data) => {
    const prev = get().products;
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, ...data } : p
      ),
    }));
    productService.updateProduct(id, data).catch((error) => {
      console.error('Failed to update product:', error);
      toast.error('Не удалось обновить товар');
      set({ products: prev });
    });
  },

  deleteProduct: (id) => {
    const prev = get().products;
    const prevTotal = get().total;
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
      total: state.total - 1,
    }));
    productService.deleteProduct(id).catch((error) => {
      console.error('Failed to delete product:', error);
      toast.error('Не удалось удалить товар');
      set({ products: prev, total: prevTotal });
    });
  },

  deleteProducts: (ids) => {
    const prev = get().products;
    const prevTotal = get().total;
    const idSet = new Set(ids);
    set((state) => ({
      products: state.products.filter((p) => !idSet.has(p.id)),
      total: state.total - ids.length,
    }));
    Promise.all(ids.map((id) => productService.deleteProduct(id))).catch((error) => {
      console.error('Failed to delete products:', error);
      toast.error('Не удалось удалить некоторые товары');
      set({ products: prev, total: prevTotal });
    });
  },
}));
