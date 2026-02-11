import { useSelector } from 'react-redux';
import { HiMenuAlt2, HiOutlineBell } from 'react-icons/hi';
import { Avatar } from '@components/common/Avatar/Avatar';
import styles from './Header.module.css';

export default function Header({ onMenuClick }) {
  const { user } = useSelector((state) => state.auth);
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button className={styles.menuBtn} onClick={onMenuClick}><HiMenuAlt2 /></button>
      </div>
      <div className={styles.right}>
        <button className={styles.iconBtn}><HiOutlineBell /><span className={styles.badge} /></button>
        <div className={styles.userPill}>
          <Avatar name={user?.name} size="sm" />
          <div className={styles.userInfo}>
            <span className={styles.userName}>{user?.name}</span>
            <span className={styles.userRole}>{user?.role}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
