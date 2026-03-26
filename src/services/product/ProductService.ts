import { apiClient } from '../../shared/api';
import type { PaginatedResponse, Product, ProductSortField, SortOrder } from '../../shared/types';

export interface FetchProductsParams {
  limit: number;
  skip: number;
  sortBy?: ProductSortField;
  order?: SortOrder;
  search?: string;
  category?: string;
}

class ProductService {
  async fetchProducts(params: FetchProductsParams): Promise<PaginatedResponse<Product>> {
    const { search, category, ...rest } = params;

    let endpoint = '/products';
    let queryParams: Record<string, unknown> = rest;

    if (search) {
      endpoint = '/products/search';
      queryParams = { ...rest, q: search };
    } else if (category) {
      endpoint = `/products/category/${category}`;
    }

    return apiClient.get<PaginatedResponse<Product>>(endpoint, {
      params: queryParams,
    });
  }

  async fetchCategories(): Promise<string[]> {
    return apiClient.get<string[]>('/products/category-list');
  }

  async updateProduct(id: number, data: Partial<Product>): Promise<Product> {
    return apiClient.put<Product>(`/products/${id}`, data);
  }

  async deleteProduct(id: number): Promise<Product> {
    return apiClient.delete<Product>(`/products/${id}`);
  }
}

export const productService = new ProductService();
