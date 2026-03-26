import { useState } from 'react';
import type { ProductFilters } from '../../../shared/types';
import styles from './FilterPanel.module.css';

interface FilterPanelProps {
  categories: string[];
  filters: ProductFilters;
  onApply: (filters: ProductFilters) => void;
  onReset: () => void;
  onClose: () => void;
}

export function FilterPanel({ categories, filters, onApply, onReset, onClose }: FilterPanelProps) {
  const [local, setLocal] = useState<ProductFilters>({ ...filters });

  const update = (key: keyof ProductFilters, value: string) => {
    setLocal((prev) => ({ ...prev, [key]: value }));
  };

  const handleApply = () => {
    onApply(local);
    onClose();
  };

  const handleReset = () => {
    onReset();
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3 className={styles.title}>Фильтры</h3>
          <button className={styles.closeBtn} onClick={onClose}>×</button>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Категория</label>
          <select
            className={styles.select}
            value={local.category}
            onChange={(e) => update('category', e.target.value)}
          >
            <option value="">Все категории</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Цена, ₽</label>
          <div className={styles.range}>
            <input
              className={styles.input}
              type="number"
              placeholder="от"
              min={0}
              value={local.priceMin}
              onChange={(e) => update('priceMin', e.target.value)}
            />
            <span className={styles.dash}>—</span>
            <input
              className={styles.input}
              type="number"
              placeholder="до"
              min={0}
              value={local.priceMax}
              onChange={(e) => update('priceMax', e.target.value)}
            />
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Минимальная оценка</label>
          <select
            className={styles.select}
            value={local.ratingMin}
            onChange={(e) => update('ratingMin', e.target.value)}
          >
            <option value="">Любая</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="4.5">4.5+</option>
          </select>
        </div>

        <div className={styles.actions}>
          <button className={styles.resetBtn} onClick={handleReset}>Сбросить</button>
          <button className={styles.applyBtn} onClick={handleApply}>Применить</button>
        </div>
      </div>
    </div>
  );
}
