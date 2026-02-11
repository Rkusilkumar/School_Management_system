import styles from './EmptyState.module.css';
import { HiOutlineInbox } from 'react-icons/hi';

export function EmptyState({ icon: Icon = HiOutlineInbox, title = 'No data found', description, action }) {
  return (
    <div className={styles.container}>
      <div className={styles.iconWrapper}><Icon className={styles.icon} /></div>
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
