import styles from './AuthLayout.module.css';
import env from '@config/env';

export function AuthLayout({ children }) {
  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <div className={styles.brand}>
          <div className={styles.logo}>SMS</div>
          <h1 className={styles.appName}>{env.APP_NAME}</h1>
          <p className={styles.tagline}>Empowering education through smart management</p>
        </div>
        <div className={styles.features}>
          <div className={styles.feature}><span className={styles.featureIcon}>\u2705</span> Student & Teacher Management</div>
          <div className={styles.feature}><span className={styles.featureIcon}>\U0001F4CA</span> Attendance & Exam Tracking</div>
          <div className={styles.feature}><span className={styles.featureIcon}>\U0001F4B0</span> Fee Management & Reports</div>
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.formWrapper}>{children}</div>
      </div>
    </div>
  );
}
