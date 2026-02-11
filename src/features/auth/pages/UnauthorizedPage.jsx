import { useNavigate } from 'react-router-dom';
import { Button } from '@components/common/Button/Button';
import styles from './UnauthorizedPage.module.css';

export default function UnauthorizedPage() {
  const navigate = useNavigate();
  return (
    <div className={styles.container}>
      <h1 className={styles.code}>403</h1>
      <h2 className={styles.title}>Access Denied</h2>
      <p className={styles.message}>You don't have permission to access this page.</p>
      <Button onClick={() => navigate(-1)}>Go Back</Button>
    </div>
  );
}
