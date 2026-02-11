import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchDashboard } from '../slices/dashboardSlice';
import { StatCard } from '../components/StatCard';
import { LoadingScreen } from '@components/common/LoadingScreen/LoadingScreen';
import { HiOutlineBookOpen, HiOutlineClipboardList, HiOutlineChartBar, HiOutlineCash } from 'react-icons/hi';
import styles from './Dashboard.module.css';

export default function StudentDashboard() {
  const dispatch = useDispatch();
  const { data, isLoading } = useSelector((state) => state.dashboard);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => { dispatch(fetchDashboard('student')); }, [dispatch]);

  if (isLoading) return <LoadingScreen />;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.greeting}>Hello, {user?.firstName || user?.name?.split(' ')[0]} 🎓</h1>
        <p className={styles.subtitle}>Keep up the great work!</p>
      </div>
      <div className={styles.statsGrid}>
        <StatCard title="Courses Enrolled" value={data?.courses || data?.totalSubjects || 0} icon={HiOutlineBookOpen} color="#4f46e5" />
        <StatCard title="Attendance" value={data?.attendance || '0%'} icon={HiOutlineClipboardList} color="#10b981" />
        <StatCard title="GPA" value={data?.gpa || '0.0'} icon={HiOutlineChartBar} color="#7c3aed" />
        <StatCard title="Pending Fees" value={data?.pendingFees || '₹0'} icon={HiOutlineCash} color="#f59e0b" />
      </div>

      {data?.recentResults?.length > 0 && (
        <div className={styles.card} style={{ marginTop: 8 }}>
          <h3 className={styles.cardTitle}>Recent Results</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr>{['Exam', 'Subject', 'Marks', 'Grade'].map(h => <th key={h} style={{ padding: '10px 14px', fontWeight: 700, color: '#475569', background: '#f8fafc', textAlign: 'left', fontSize: 12, textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
              <tbody>{data.recentResults.map((r, i) => (
                <tr key={i}><td style={{ padding: '10px 14px', borderBottom: '1px solid #f1f5f9', fontSize: 14 }}>{r.examName}</td><td style={{ padding: '10px 14px', borderBottom: '1px solid #f1f5f9', fontSize: 14 }}>{r.subject}</td><td style={{ padding: '10px 14px', borderBottom: '1px solid #f1f5f9', fontWeight: 700, color: '#4f46e5' }}>{r.marksObtained}/{r.totalMarks}</td><td style={{ padding: '10px 14px', borderBottom: '1px solid #f1f5f9', fontWeight: 700, color: '#7c3aed' }}>{r.grade}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
