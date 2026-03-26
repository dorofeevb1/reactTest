import styles from './AddProductModal.module.css';

interface FormFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
}

export function FormField({
  label,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
}: FormFieldProps) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <input
        className={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        type={type}
        {...(type === 'number' ? { min: 0, step: 0.01 } : {})}
      />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
