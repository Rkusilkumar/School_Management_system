import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createStudent, fetchStudentById, updateStudent, clearSelected } from '../slices/studentSlice';
import { StudentForm } from '../components/StudentForm';
import api from '@services/api/axiosInstance';
import { LoadingScreen } from '@components/common/LoadingScreen/LoadingScreen';
import { Button } from '@components/common/Button/Button';
import { HiArrowLeft } from 'react-icons/hi';

export default function StudentCreatePage() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selected, isLoading } = useSelector((state) => state.students);
  const { user } = useSelector((state) => state.auth);
  const basePath = user?.role === 'admin' ? '/admin' : '/teacher';
  const [classOptions, setClassOptions] = useState([]);

  useEffect(() => {
    api.get('/classes', { params: { limit: 50 } }).then(res => {
      const list = res.data?.classes || [];
      setClassOptions(list.map(c => ({ value: c.id, label: c.name })));
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (isEdit) dispatch(fetchStudentById(id));
    return () => dispatch(clearSelected());
  }, [dispatch, id, isEdit]);

  const handleSubmit = async (values) => {
    const cls = classOptions.find(c => c.value === values.classId);
    const payload = { ...values, className: cls?.label || '' };
    if (isEdit) {
      const result = await dispatch(updateStudent({ id, data: payload }));
      if (updateStudent.fulfilled.match(result)) navigate(`${basePath}/students`);
    } else {
      const result = await dispatch(createStudent(payload));
      if (createStudent.fulfilled.match(result)) navigate(`${basePath}/students`);
    }
  };

  if (isEdit && !selected) return <LoadingScreen />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <Button variant="ghost" icon={HiArrowLeft} onClick={() => navigate(-1)} style={{ marginBottom: 8 }}>Back</Button>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.03em' }}>{isEdit ? 'Edit Student' : 'Add New Student'}</h1>
          <p style={{ fontSize: 14, color: '#64748b', margin: '2px 0 0' }}>{isEdit ? 'Update student details' : 'Fill in the student details below'}</p>
        </div>
      </div>
      <div style={{ background: '#fff', borderRadius: 16, padding: 32, border: '1px solid #e2e8f0' }}>
        <StudentForm
          initialValues={isEdit ? selected : undefined}
          classOptions={classOptions}
          onSubmit={handleSubmit}
          onCancel={() => navigate(-1)}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
