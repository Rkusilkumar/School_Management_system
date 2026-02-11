import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchDashboard } from '../slices/dashboardSlice';
import { StatCard } from '../components/StatCard';
import { LoadingScreen } from '@components/common/LoadingScreen/LoadingScreen';
import { HiOutlineUsers, HiOutlineAcademicCap, HiOutlineBookOpen, HiOutlineCash } from 'react-icons/hi';
import { formatDate } from '@utils/formatters';
import styles from './Dashboard.module.css';

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const { data, isLoading } = useSelector((state) => state.dashboard);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => { dispatch(fetchDashboard('admin')); }, [dispatch]);

  if (isLoading) return <LoadingScreen />;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.greeting}>Welcome back, {user?.firstName || user?.name?.split(' ')[0]} 👋</h1>
          <p className={styles.subtitle}>Here's what's happening at your school today.</p>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <StatCard title="Total Students" value={data?.totalStudents || 0} icon={HiOutlineUsers} trend="+12% this month" trendUp color="#4f46e5" />
        <StatCard title="Total Teachers" value={data?.totalTeachers || 0} icon={HiOutlineAcademicCap} color="#7c3aed" />
        <StatCard title="Active Classes" value={data?.activeClasses || 0} icon={HiOutlineBookOpen} color="#06b6d4" />
        <StatCard title="Fee Collected" value={data?.feeCollected || '₹0'} icon={HiOutlineCash} trend="+8% vs last month" trendUp color="#10b981" />
      </div>

      <div className={styles.grid2}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Recent Activities</h3>
          {data?.recentActivities?.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {data.recentActivities.map((a) => (
                <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f1f5f9' }}>
                  <span style={{ fontSize: 14, color: '#334155' }}>{a.text}</span>
                  <span style={{ fontSize: 12, color: '#94a3b8', whiteSpace: 'nowrap', marginLeft: 12 }}>{a.time}</span>
                </div>
              ))}
            </div>
          ) : <p className={styles.placeholder}>No recent activities.</p>}
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Upcoming Events</h3>
          {data?.upcomingEvents?.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {data.upcomingEvents.map((e) => (
                <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f1f5f9' }}>
                  <span style={{ fontSize: 14, color: '#334155', fontWeight: 500 }}>{e.title}</span>
                  <span style={{ fontSize: 12, color: '#4f46e5', fontWeight: 600, background: '#eef2ff', padding: '4px 10px', borderRadius: 6 }}>{formatDate(e.date)}</span>
                </div>
              ))}
            </div>
          ) : <p className={styles.placeholder}>No upcoming events.</p>}
        </div>
      </div>
    </div>
  );
}
