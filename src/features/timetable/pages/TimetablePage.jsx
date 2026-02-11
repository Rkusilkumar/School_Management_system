import { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import api from '@services/api/axiosInstance';
import { Button } from '@components/common/Button/Button';
import { Modal } from '@components/common/Modal/Modal';
import { FormField } from '@components/common/FormField/FormField';
import { LoadingScreen } from '@components/common/LoadingScreen/LoadingScreen';
import { ConfirmDialog } from '@components/common/ConfirmDialog/ConfirmDialog';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi';
import toast from 'react-hot-toast';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TIMES = ['9:00 - 9:45', '9:45 - 10:30', '10:45 - 11:30', '11:30 - 12:15', '1:00 - 1:45', '1:45 - 2:30'];
const SUBJECTS = ['Mathematics', 'English', 'Science', 'Social Science', 'Tamil', 'Computer Science', 'Physical Education', 'Art'];

const cellStyle = { padding: '8px 10px', borderBottom: '1px solid #e2e8f0', fontSize: 13 };
const thStyle = { ...cellStyle, fontWeight: 700, color: '#475569', background: '#f8fafc', textAlign: 'left', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em' };

const subjectColors = { Mathematics: '#4f46e5', English: '#7c3aed', Science: '#06b6d4', 'Social Science': '#f59e0b', Tamil: '#10b981', 'Computer Science': '#ec4899', 'Physical Education': '#ef4444', Art: '#8b5cf6' };

export default function TimetablePage() {
  const { user } = useSelector((s) => s.auth);
  const isAdmin = user?.role === 'admin';
  const isStudent = user?.role === 'student';
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [timetableData, setTimetableData] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [editDay, setEditDay] = useState('');
  const [periods, setPeriods] = useState(TIMES.map((t, i) => ({ period: i + 1, subject: '', teacher: '', teacherId: '', time: t })));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        if (isStudent) {
          const studentData = user;
          setSelectedClass(studentData.classId || '1');
        }
        const classRes = await api.get('/classes', { params: { limit: 50 } });
        const classList = classRes.data?.classes || [];
        setClasses(classList);
        if (!isStudent && classList.length) setSelectedClass(classList[0].id);
        if (isAdmin) {
          const tRes = await api.get('/teachers', { params: { limit: 50 } });
          setTeachers(tRes.data?.teachers || []);
        }
      } catch {} finally { setLoading(false); }
    };
    load();
  }, [isAdmin, isStudent, user]);

  const fetchTimetable = useCallback(async () => {
    if (!selectedClass) return;
    setLoading(true);
    try {
      const res = await api.get(`/timetable/class/${selectedClass}`);
      setTimetableData(res.data || []);
    } catch {} finally { setLoading(false); }
  }, [selectedClass]);

  useEffect(() => { fetchTimetable(); }, [fetchTimetable]);

  const openCreate = (day) => {
    setEditDay(day);
    const existing = timetableData.find(t => t.day === day);
    if (existing) {
      setPeriods(TIMES.map((time, i) => {
        const p = existing.periods.find(ep => ep.period === i + 1);
        return p ? { ...p, time } : { period: i + 1, subject: '', teacher: '', teacherId: '', time };
      }));
    } else {
      setPeriods(TIMES.map((t, i) => ({ period: i + 1, subject: '', teacher: '', teacherId: '', time: t })));
    }
    setModalOpen(true);
  };

  const updatePeriod = (idx, field, value) => {
    const updated = [...periods];
    updated[idx] = { ...updated[idx], [field]: value };
    if (field === 'teacherId') {
      const t = teachers.find(tc => tc.id === value);
      updated[idx].teacher = t ? t.name : '';
    }
    setPeriods(updated);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.post('/timetable', { classId: selectedClass, day: editDay, periods: periods.filter(p => p.subject) });
      toast.success(`Timetable for ${editDay} saved`);
      setModalOpen(false); fetchTimetable();
    } catch { toast.error('Failed to save'); } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/timetable/${deleteTarget}`);
      toast.success('Timetable entry deleted');
      setDeleteTarget(null); fetchTimetable();
    } catch { toast.error('Failed to delete'); }
  };

  const getClassTimetable = () => {
    const map = {};
    DAYS.forEach(d => { map[d] = timetableData.find(t => t.day === d); });
    return map;
  };

  if (loading && !timetableData.length) return <LoadingScreen />;

  const dayMap = getClassTimetable();
  const className = classes.find(c => c.id === selectedClass)?.name || '';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.03em' }}>Timetable</h1>
          <p style={{ fontSize: 14, color: '#64748b', margin: '2px 0 0' }}>{className ? `Weekly schedule for ${className}` : 'View and manage class timetables'}</p>
        </div>
        {!isStudent && (
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 14, background: '#fff' }}>
              {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        )}
      </div>

      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ ...thStyle, width: 100 }}>Day</th>
              {TIMES.map((t, i) => <th key={i} style={thStyle}>P{i + 1}<br /><span style={{ fontWeight: 400, fontSize: 10, color: '#94a3b8' }}>{t}</span></th>)}
              {isAdmin && <th style={{ ...thStyle, width: 80 }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {DAYS.map(day => {
              const entry = dayMap[day];
              return (
                <tr key={day}>
                  <td style={{ ...cellStyle, fontWeight: 700, color: '#1e293b', background: '#fafbfc' }}>{day}</td>
                  {TIMES.map((_, i) => {
                    const period = entry?.periods?.find(p => p.period === i + 1);
                    const bg = period ? (subjectColors[period.subject] || '#6366f1') + '12' : '#fafbfc';
                    const color = period ? subjectColors[period.subject] || '#6366f1' : '#94a3b8';
                    return (
                      <td key={i} style={{ ...cellStyle, background: bg, minWidth: 110 }}>
                        {period ? (
                          <div>
                            <div style={{ fontWeight: 600, color, fontSize: 12 }}>{period.subject}</div>
                            <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{period.teacher}</div>
                          </div>
                        ) : <span style={{ color: '#cbd5e1', fontSize: 12 }}>—</span>}
                      </td>
                    );
                  })}
                  {isAdmin && (
                    <td style={cellStyle}>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button onClick={() => openCreate(day)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, background: '#f1f5f9', border: 'none', borderRadius: 6, color: '#475569', cursor: 'pointer', fontSize: 14 }} title="Edit"><HiOutlinePencil /></button>
                        {entry && <button onClick={() => setDeleteTarget(entry.id)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, background: '#fef2f2', border: 'none', borderRadius: 6, color: '#ef4444', cursor: 'pointer', fontSize: 14 }} title="Delete"><HiOutlineTrash /></button>}
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={`Timetable — ${editDay}`} size="lg">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {periods.map((p, idx) => (
            <div key={idx} style={{ display: 'grid', gridTemplateColumns: '80px 1fr 1fr', gap: 12, alignItems: 'center', padding: '8px 0', borderBottom: idx < periods.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#64748b' }}>P{p.period}<br /><span style={{ fontSize: 10, fontWeight: 400 }}>{p.time}</span></span>
              <FormField name={`subject-${idx}`} type="select" value={p.subject} onChange={(e) => updatePeriod(idx, 'subject', e.target.value)} options={SUBJECTS.map(s => ({ value: s, label: s }))} placeholder="Select subject" />
              <FormField name={`teacher-${idx}`} type="select" value={p.teacherId} onChange={(e) => updatePeriod(idx, 'teacherId', e.target.value)} options={teachers.map(t => ({ value: t.id, label: `${t.firstName} ${t.lastName}` }))} placeholder="Select teacher" />
            </div>
          ))}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} isLoading={saving}>Save Timetable</Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} title="Delete Timetable" message="Are you sure you want to delete this day's timetable?" confirmText="Delete" />
    </div>
  );
}
