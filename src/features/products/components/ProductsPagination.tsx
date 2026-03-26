import { usePagination } from '../../../shared/hooks';
import styles from './ProductsPagination.module.css';

interface ProductsPaginationProps {
  page: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
}

export function ProductsPagination({ page, total, limit, onPageChange }: ProductsPaginationProps) {
  const { pages, startItem, endItem, totalPages } = usePagination(page, total, limit);

  if (total === 0) return null;

  return (
    <div className={styles.footer}>
      <span className={styles.info}>
        Показано {startItem}-{endItem} из {total}
      </span>
      <div className={styles.pagination}>
        <button
          className={styles.pageBtn}
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          ‹
        </button>
        {pages.map((p, i) =>
          typeof p === 'number' ? (
            <button
              key={p}
              className={`${styles.pageBtn} ${page === p ? styles.active : ''}`}
              onClick={() => onPageChange(p)}
            >
              {p}
            </button>
          ) : (
            <span key={`ellipsis-${i}`} className={styles.ellipsis}>…</span>
          )
        )}
        <button
          className={styles.pageBtn}
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}
