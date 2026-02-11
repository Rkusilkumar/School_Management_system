import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { HiOutlineLogout } from 'react-icons/hi';
import { getNavByRole } from '@config/navigation';
import { logoutUser } from '@features/auth/slices/authSlice';
import { Avatar } from '@components/common/Avatar/Avatar';
import { cn } from '@utils/cn';
import styles from './Sidebar.module.css';

export default function Sidebar({ isOpen, onToggle }) {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const navItems = getNavByRole(user?.role);

  const handleLogout = () => { dispatch(logoutUser()); navigate('/login'); };

  return (
    <aside className={cn(styles.sidebar, !isOpen && styles.collapsed)}>
      <div className={styles.brand}>
        <div className={styles.logo}>SMS</div>
        {isOpen && <span className={styles.brandText}>School MS</span>}
      </div>

      <nav className={styles.nav}>
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} className={({ isActive }) => cn(styles.navItem, isActive && styles.active)}>
            <item.icon className={styles.navIcon} />
            {isOpen && <span className={styles.navLabel}>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className={styles.footer}>
        <div className={styles.userInfo}>
          <Avatar name={user?.name} size="sm" />
          {isOpen && (
            <div className={styles.userMeta}>
              <span className={styles.userName}>{user?.name}</span>
              <span className={styles.userRole}>{user?.role}</span>
            </div>
          )}
        </div>
        <button className={styles.logoutBtn} onClick={handleLogout} title="Logout">
          <HiOutlineLogout />
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
