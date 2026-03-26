import { AppConfig } from '../../../shared/config/app.config';
import styles from './StockBar.module.css';

interface StockBarProps {
  stock: number;
}

export function StockBar({ stock }: StockBarProps) {
  const filledCount = Math.min(
    AppConfig.STOCK_BAR_SEGMENTS,
    Math.ceil(stock / AppConfig.STOCK_SEGMENT_DIVISOR),
  );

  return (
    <div className={styles.bar}>
      {Array.from({ length: AppConfig.STOCK_BAR_SEGMENTS }, (_, i) => (
        <div
          key={i}
          className={`${styles.segment} ${i < filledCount ? styles.filled : ''}`}
        />
      ))}
    </div>
  );
}
