import { useState } from 'react';
import type { FormEvent } from 'react';
import type { CreateProductDto } from '../../../shared/types';
import { FormField } from './FormField';
import styles from './AddProductModal.module.css';

interface AddProductModalProps {
  onClose: () => void;
  onAdd: (data: CreateProductDto) => void;
}

type FormErrors = Partial<Record<keyof CreateProductDto, string>>;

export function AddProductModal({ onClose, onAdd }: AddProductModalProps) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [brand, setBrand] = useState('');
  const [sku, setSku] = useState('');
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
    onAdd({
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
          <h2 className={styles.title}>Добавить товар</h2>
          <button className={styles.closeBtn} onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          <FormField label="Наименование" value={title} onChange={setTitle} error={errors.title} placeholder="Введите название товара" />
          <FormField label="Цена" value={price} onChange={setPrice} error={errors.price} placeholder="0" type="number" />
          <FormField label="Вендор" value={brand} onChange={setBrand} error={errors.brand} placeholder="Название бренда" />
          <FormField label="Артикул" value={sku} onChange={setSku} error={errors.sku} placeholder="SKU" />
          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Отмена</button>
            <button type="submit" className={styles.submitBtn}>Добавить</button>
          </div>
        </form>
      </div>
    </div>
  );
}
