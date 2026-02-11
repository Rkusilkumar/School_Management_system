import styles from './LoadingScreen.module.css';
import { cn } from '@utils/cn';

export function LoadingScreen({ fullScreen = false, text = 'Loading...' }) {
  return (
    <div className={cn(styles.container, fullScreen && styles.fullScreen)}>
      <div className={styles.loader}><div className={styles.dot} /><div className={styles.dot} /><div className={styles.dot} /></div>
      {text && <p className={styles.text}>{text}</p>}
    </div>
  );
}
