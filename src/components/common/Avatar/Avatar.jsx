import { getInitials } from '@utils/formatters';
import styles from './Avatar.module.css';
import { cn } from '@utils/cn';

const SIZES = { sm: styles.sm, md: styles.md, lg: styles.lg, xl: styles.xl };
const COLORS = ['#4f46e5', '#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

export function Avatar({ name, src, size = 'md', className }) {
  const colorIndex = name ? name.charCodeAt(0) % COLORS.length : 0;
  if (src) return <img src={src} alt={name} className={cn(styles.avatar, SIZES[size], className)} />;
  return <div className={cn(styles.avatar, styles.initials, SIZES[size], className)} style={{ background: COLORS[colorIndex] }}>{getInitials(name)}</div>;
}
