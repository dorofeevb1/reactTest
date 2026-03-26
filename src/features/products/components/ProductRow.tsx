import { useState, useCallback } from 'react';
import type { Product } from '../../../shared/types';
import { AppConfig } from '../../../shared/config/app.config';
import { formatPrice } from '../../../shared/lib/formatPrice';
import { StockBar } from './StockBar';
import { ActionMenu } from './ActionMenu';
import styles from './ProductRow.module.css';

interface ProductRowProps {
  product: Product;
  isSelected: boolean;
  onToggle: () => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function ProductRow({ product, isSelected, onToggle, onEdit, onDelete }: ProductRowProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isLowRating = product.rating < AppConfig.LOW_RATING_THRESHOLD;

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <tr className={`${styles.row} ${isSelected ? styles.selected : ''}`}>
      <td>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onToggle}
        />
      </td>
      <td>
        <div className={styles.nameCell}>
          {product.thumbnail && (
            <img
              className={styles.thumbnail}
              src={product.thumbnail}
              alt={product.title}
            />
          )}
          <div>
            <div className={styles.name}>{product.title}</div>
            <div className={styles.category}>{product.category}</div>
          </div>
        </div>
      </td>
      <td className={styles.vendor}>{product.brand || '—'}</td>
      <td>{product.sku || '—'}</td>
      <td>
        <span className={isLowRating ? styles.ratingLow : styles.rating}>
          {product.rating.toFixed(1)}/5
        </span>
      </td>
      <td>{formatPrice(product.price)}</td>
      <td><StockBar stock={product.stock} /></td>
      <td style={{ position: 'relative' }}>
        <button
          className={styles.moreBtn}
          title="Действия"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="5" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="12" cy="19" r="2" />
          </svg>
        </button>
        {menuOpen && (
          <ActionMenu
            onEdit={() => { closeMenu(); onEdit(product); }}
            onDelete={() => { closeMenu(); onDelete(product); }}
            onClose={closeMenu}
          />
        )}
      </td>
    </tr>
  );
}
