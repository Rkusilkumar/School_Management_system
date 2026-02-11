import styles from './StatCard.module.css';

export function StatCard({ title, value, icon: Icon, trend, trendUp, color = '#4f46e5' }) {
  return (
    <div className={styles.card}>
      <div className={styles.iconWrapper} style={{ background: color + '15' }}>
        <Icon className={styles.icon} style={{ color }} />
      </div>
      <div className={styles.content}>
        <p className={styles.title}>{title}</p>
        <h3 className={styles.value}>{value}</h3>
        {trend && <span className={styles.trend} data-up={trendUp}>{trendUp ? '\u2191' : '\u2193'} {trend}</span>}
      </div>
    </div>
  );
}
