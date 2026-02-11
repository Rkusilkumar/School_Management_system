import styles from './StatusBadge.module.css';
import { cn } from '@utils/cn';

const VARIANT_MAP = {
  success: styles.success, error: styles.error, warning: styles.warning, info: styles.info, default: styles.default,
  present: styles.success, absent: styles.error, late: styles.warning, excused: styles.info,
  paid: styles.success, pending: styles.warning, overdue: styles.error, active: styles.success, inactive: styles.default,
};

export function StatusBadge({ status, variant, label, className }) {
  const variantClass = VARIANT_MAP[variant || status?.toLowerCase()] || styles.default;
  return <span className={cn(styles.badge, variantClass, className)}>{label || status}</span>;
}
