export interface PaginatedResponse<T> {
  total: number;
  skip: number;
  limit: number;
  products: T[];
}

export interface PaginationParams {
  limit: number;
  skip: number;
}

export type SortOrder = 'asc' | 'desc';
