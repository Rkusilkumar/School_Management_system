import { useSelector, useDispatch } from 'react-redux';
import { Outlet } from 'react-router-dom';
import { toggleSidebar } from '@store/uiSlice';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import styles from './DashboardLayout.module.css';
import { cn } from '@utils/cn';

export function DashboardLayout() {
  const { sidebarOpen } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  return (
    <div className={styles.layout}>
      <Sidebar isOpen={sidebarOpen} onToggle={() => dispatch(toggleSidebar())} />
      <div className={cn(styles.main, !sidebarOpen && styles.mainExpanded)}>
        <Header onMenuClick={() => dispatch(toggleSidebar())} />
        <main className={styles.content}><Outlet /></main>
      </div>
    </div>
  );
}
