import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchDashboard } from '../slices/dashboardSlice';
import { StatCard } from '../components/StatCard';
import { LoadingScreen } from '@components/common/LoadingScreen/LoadingScreen';
import { HiOutlineUsers, HiOutlineBookOpen, HiOutlineClipboardList, HiOutlineChartBar } from 'react-icons/hi';
import styles from './Dashboard.module.css';

export default function TeacherDashboard() {
  const dispatch = useDispatch();
  const { data, isLoading } = useSelector((state) => state.dashboard);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => { dispatch(fetchDashboard('teacher')); }, [dispatch]);

  if (isLoading) return <LoadingScreen />;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.greeting}>Good day, {user?.firstName || user?.name?.split(' ')[0]} 👋</h1>
        <p className={styles.subtitle}>Your teaching overview for today.</p>
      </div>
      <div className={styles.statsGrid}>
        <StatCard title="My Students" value={data?.myStudents || data?.totalStudents || 0} icon={HiOutlineUsers} color="#4f46e5" />
        <StatCard title="My Classes" value={data?.myClasses || 0} icon={HiOutlineBookOpen} color="#7c3aed" />
        <StatCard title="Today's Attendance" value={data?.todayAttendance || '0%'} icon={HiOutlineClipboardList} color="#06b6d4" />
        <StatCard title="Avg Performance" value={data?.avgPerformance || '0%'} icon={HiOutlineChartBar} color="#10b981" />
      </div>

      <div className={styles.grid2}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '8px 0' }}>
            {[['Mark Attendance', '/teacher/attendance'], ['View Timetable', '/teacher/timetable'], ['View Students', '/teacher/students'], ['View Notices', '/teacher/notices']].map(([label, path]) => (
              <a key={label} href={path} style={{ display: 'block', padding: '10px 14px', background: '#f8fafc', borderRadius: 8, color: '#4f46e5', textDecoration: 'none', fontWeight: 600, fontSize: 14, transition: 'background 0.2s' }}>{label}</a>
            ))}
          </div>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Upcoming Exams</h3>
          <p style={{ fontSize: 14, color: '#64748b' }}>{data?.upcomingExams || 0} upcoming examination(s)</p>
        </div>
      </div>
    </div>
  );
}
