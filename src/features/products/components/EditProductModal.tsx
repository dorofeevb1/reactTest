import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Product } from '../../../shared/types';
import { FormField } from './FormField';
import styles from './AddProductModal.module.css';

interface EditProductModalProps {
  product: Product;
  onClose: () => void;
  onSave: (id: number, data: Partial<Product>) => void;
}

type FormErrors = Partial<Record<'title' | 'price' | 'brand' | 'sku', string>>;

export function EditProductModal({ product, onClose, onSave }: EditProductModalProps) {
  const [title, setTitle] = useState(product.title);
  const [price, setPrice] = useState(String(product.price));
  const [brand, setBrand] = useState(product.brand || '');
  const [sku, setSku] = useState(product.sku || '');
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!title.trim()) errs.title = 'Обязательное поле';
    if (!price.trim()) errs.price = 'Обязательное поле';
    else if (isNaN(Number(price)) || Number(price) <= 0) errs.price = 'Укажите корректную цену';
    if (!brand.trim()) errs.brand = 'Обязательное поле';
    if (!sku.trim()) errs.sku = 'Обязательное поле';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(product.id, {
      title: title.trim(),
      price: Number(price),
      brand: brand.trim(),
      sku: sku.trim(),
    });
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Редактировать товар</h2>
          <button className={styles.closeBtn} onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          <FormField label="Наименование" value={title} onChange={setTitle} error={errors.title} />
          <FormField label="Цена" value={price} onChange={setPrice} error={errors.price} type="number" />
          <FormField label="Вендор" value={brand} onChange={setBrand} error={errors.brand} />
          <FormField label="Артикул" value={sku} onChange={setSku} error={errors.sku} />
          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Отмена</button>
            <button type="submit" className={styles.submitBtn}>Сохранить</button>
          </div>
        </form>
      </div>
    </div>
  );
}
