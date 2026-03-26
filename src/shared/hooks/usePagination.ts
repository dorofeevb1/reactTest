import { useMemo } from 'react';

interface PaginationResult {
  pages: (number | '...')[];
  startItem: number;
  endItem: number;
  totalPages: number;
}

export function usePagination(page: number, total: number, limit: number): PaginationResult {
  return useMemo(() => {
    const totalPages = Math.ceil(total / limit);
    const startItem = total > 0 ? (page - 1) * limit + 1 : 0;
    const endItem = Math.min(page * limit, total);

    const pages: (number | '...')[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push('...');

      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);
      for (let i = start; i <= end; i++) pages.push(i);

      if (page < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }

    return { pages, startItem, endItem, totalPages };
  }, [page, total, limit]);
}
