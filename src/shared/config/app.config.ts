export const AppConfig = {
  API_BASE_URL: 'https://dummyjson.com',
  PRODUCTS_PER_PAGE: 20,
  SEARCH_DEBOUNCE_MS: 400,
  TOAST_AUTO_CLOSE_MS: 3000,
  LOW_RATING_THRESHOLD: 3.5,
  STOCK_BAR_SEGMENTS: 5,
  STOCK_SEGMENT_DIVISOR: 20,
} as const;

export const StorageKeys = {
  AUTH_TOKEN: 'token',
} as const;

export const Routes = {
  LOGIN: '/',
  PRODUCTS: '/products',
} as const;
