import { cn } from '@utils/cn';
import styles from './FormField.module.css';

export function FormField({ label, name, type = 'text', value, onChange, onBlur, error, touched, placeholder, required, disabled, options, rows, className }) {
  const showError = touched && error;
  const inputProps = { id: name, name, value: value ?? '', onChange, onBlur, placeholder, disabled, className: cn(styles.input, showError && styles.inputError) };

  const renderInput = () => {
    if (type === 'select') return (
      <select {...inputProps} className={cn(styles.select, showError && styles.inputError)}>
        <option value="">{placeholder || 'Select...'}</option>
        {options?.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
      </select>
    );
    if (type === 'textarea') return <textarea {...inputProps} rows={rows || 4} className={cn(styles.textarea, showError && styles.inputError)} />;
    return <input {...inputProps} type={type} />;
  };

  return (
    <div className={cn(styles.field, className)}>
      {label && <label htmlFor={name} className={styles.label}>{label} {required && <span className={styles.required}>*</span>}</label>}
      {renderInput()}
      {showError && <span className={styles.error}>{error}</span>}
    </div>
  );
}
