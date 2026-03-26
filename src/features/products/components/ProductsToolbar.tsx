import { Icon } from '../../../shared/ui';
import styles from './ProductsToolbar.module.css';

interface ProductsToolbarProps {
  onRefresh: () => void;
  onAdd: () => void;
  onFilter: () => void;
  hasActiveFilters: boolean;
  selectedCount: number;
  onDeleteSelected: () => void;
}

export function ProductsToolbar({
  onRefresh,
  onAdd,
  onFilter,
  hasActiveFilters,
  selectedCount,
  onDeleteSelected,
}: ProductsToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <span className={styles.title}>
        Все позиции
        {selectedCount > 0 && (
          <span className={styles.selectedInfo}> — выбрано: {selectedCount}</span>
        )}
      </span>
      <div className={styles.actions}>
        {selectedCount > 0 && (
          <button className={styles.deleteBtn} onClick={onDeleteSelected}>
            Удалить ({selectedCount})
          </button>
        )}
        <button className={styles.iconBtn} onClick={onRefresh} title="Обновить">
          <Icon size={18}>
            <polyline points="23 4 23 10 17 10" />
            <polyline points="1 20 1 14 7 14" />
            <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
          </Icon>
        </button>
        <button
          className={`${styles.iconBtn} ${hasActiveFilters ? styles.iconBtnActive : ''}`}
          onClick={onFilter}
          title="Фильтр"
        >
          <Icon size={18}>
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </Icon>
        </button>
        <button className={styles.addBtn} onClick={onAdd}>
          Добавить
        </button>
      </div>
    </div>
  );
}
