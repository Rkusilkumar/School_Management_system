import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchStudentById, clearSelected } from '../slices/studentSlice';
import { LoadingScreen } from '@components/common/LoadingScreen/LoadingScreen';
import { Avatar } from '@components/common/Avatar/Avatar';
import { StatusBadge } from '@components/common/StatusBadge/StatusBadge';
import { Button } from '@components/common/Button/Button';
import { HiOutlinePencil, HiArrowLeft } from 'react-icons/hi';
import { formatDate } from '@utils/formatters';

export default function StudentDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selected: student, isLoading } = useSelector((state) => state.students);
  const { user } = useSelector((state) => state.auth);
  const isAdmin = user?.role === 'admin';
  const basePath = isAdmin ? '/admin' : '/teacher';

  useEffect(() => { dispatch(fetchStudentById(id)); return () => dispatch(clearSelected()); }, [dispatch, id]);

  if (isLoading || !student) return <LoadingScreen />;

  const displayName = student.firstName ? `${student.firstName} ${student.lastName}` : student.name;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <Button variant="ghost" icon={HiArrowLeft} onClick={() => navigate(-1)}>Back</Button>
        {isAdmin && <Button icon={HiOutlinePencil} onClick={() => navigate(`${basePath}/students/${id}/edit`)}>Edit Student</Button>}
      </div>
      <div style={{ background: '#fff', borderRadius: 16, padding: 32, border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
          <Avatar name={displayName} size="xl" />
          <div>
            <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: '#0f172a' }}>{displayName}</h2>
            <p style={{ margin: '4px 0 8px', color: '#64748b', fontSize: 14 }}>{student.email}</p>
            <StatusBadge status={student.status || 'active'} />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {[
            ['Roll Number', student.rollNumber],
            ['Class', student.className],
            ['Gender', student.gender ? student.gender.charAt(0).toUpperCase() + student.gender.slice(1) : null],
            ['Date of Birth', formatDate(student.dateOfBirth)],
            ['Phone', student.phone],
            ['Parent Name', student.parentName],
            ['Parent Phone', student.parentPhone],
            ['Address', student.address],
            ['Admission Date', formatDate(student.admissionDate)],
          ].map(([label, value]) => (
            <div key={label}>
              <p style={{ fontSize: 12, color: '#94a3b8', margin: '0 0 4px', fontWeight: 600, textTransform: 'uppercase' }}>{label}</p>
              <p style={{ fontSize: 14, color: '#1e293b', margin: 0, fontWeight: 500 }}>{value || '\u2014'}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
