import { cn } from '@utils/cn';
import styles from './Button.module.css';

const VARIANTS = { primary: styles.primary, secondary: styles.secondary, danger: styles.danger, ghost: styles.ghost, outline: styles.outline };
const SIZES = { sm: styles.sm, md: styles.md, lg: styles.lg };

export function Button({ children, variant = 'primary', size = 'md', isLoading = false, disabled = false, fullWidth = false, icon: Icon, className, ...props }) {
  return (
    <button className={cn(styles.button, VARIANTS[variant], SIZES[size], fullWidth && styles.fullWidth, className)} disabled={disabled || isLoading} {...props}>
      {isLoading ? <span className={styles.spinner} /> : Icon && <Icon className={styles.icon} />}
      {children}
    </button>
  );
}
