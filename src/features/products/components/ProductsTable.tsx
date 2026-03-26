import { useRef, useEffect } from 'react';
import type { Product, ProductSortField, SortOrder } from '../../../shared/types';
import { ProductRow } from './ProductRow';
import styles from './ProductsTable.module.css';

interface ProductsTableProps {
  products: Product[];
  sortBy: ProductSortField | undefined;
  sortOrder: SortOrder | undefined;
  onSort: (field: ProductSortField) => void;
  selectedIds: Set<number>;
  onToggleRow: (id: number) => void;
  isAllSelected: boolean;
  isIndeterminate: boolean;
  onToggleAll: () => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (product: Product) => void;
}

export function ProductsTable({
  products,
  sortBy,
  sortOrder,
  onSort,
  selectedIds,
  onToggleRow,
  isAllSelected,
  isIndeterminate,
  onToggleAll,
  onEditProduct,
  onDeleteProduct,
}: ProductsTableProps) {
  const checkboxRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = isIndeterminate;
    }
  }, [isIndeterminate]);

  const renderSortIcon = (field: ProductSortField) => {
    if (sortBy !== field) return <span className={styles.sortIcon}>⇅</span>;
    return (
      <span className={styles.sortIconActive}>
        {sortOrder === 'asc' ? '↑' : '↓'}
      </span>
    );
  };

  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.thCheck}>
              <input
                ref={checkboxRef}
                type="checkbox"
                checked={isAllSelected}
                onChange={onToggleAll}
              />
            </th>
            <th className={styles.sortable} onClick={() => onSort('title')}>
              Наименование {renderSortIcon('title')}
            </th>
            <th>Вендор</th>
            <th>Артикул</th>
            <th className={styles.sortable} onClick={() => onSort('rating')}>
              Оценка {renderSortIcon('rating')}
            </th>
            <th className={styles.sortable} onClick={() => onSort('price')}>
              Цена, ₽ {renderSortIcon('price')}
            </th>
            <th className={styles.sortable} onClick={() => onSort('stock')}>
              Количество {renderSortIcon('stock')}
            </th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <ProductRow
              key={product.id}
              product={product}
              isSelected={selectedIds.has(product.id)}
              onToggle={() => onToggleRow(product.id)}
              onEdit={onEditProduct}
              onDelete={onDeleteProduct}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
