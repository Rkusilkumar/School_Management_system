import { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import api from '@services/api/axiosInstance';
import { Button } from '@components/common/Button/Button';
import { StatusBadge } from '@components/common/StatusBadge/StatusBadge';
import { LoadingScreen } from '@components/common/LoadingScreen/LoadingScreen';
import { EmptyState } from '@components/common/EmptyState/EmptyState';
import { HiOutlineClipboardCheck, HiOutlineCheck, HiOutlineX, HiOutlineClock } from 'react-icons/hi';
import toast from 'react-hot-toast';

const btnBase = { display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6px 14px', borderRadius: 8, border: '2px solid transparent', cursor: 'pointer', fontSize: 12, fontWeight: 600, gap: 4, transition: 'all 0.2s' };

export default function AttendancePage() {
  const { user } = useSelector((s) => s.auth);
  const isStudent = user?.role === 'student';
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [existingRecords, setExistingRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [myAttendance, setMyAttendance] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        if (isStudent) {
          const res = await api.get(`/students/${user.id}/attendance`);
          setMyAttendance(res.data || []);
        } else {
          const classRes = await api.get('/classes', { params: { limit: 50 } });
          const classList = classRes.data?.classes || [];
          setClasses(classList);
          if (classList.length) setSelectedClass(classList[0].id);
        }
      } catch {} finally { setLoading(false); }
    };
    load();
  }, [isStudent, user]);

  const fetchClassData = useCallback(async () => {
    if (!selectedClass || isStudent) return;
    setLoading(true);
    try {
      const [studentsRes, attendanceRes] = await Promise.all([
        api.get(`/classes/${selectedClass}/students`),
        api.get(`/attendance/class/${selectedClass}`, { params: { date: selectedDate } })
      ]);
      const sList = studentsRes.data || [];
      setStudents(sList);
      const records = attendanceRes.data || [];
      setExistingRecords(records);
      const attMap = {};
      sList.forEach(s => { const rec = records.find(r => r.studentId === s.id); attMap[s.id] = rec?.status || 'present'; });
      setAttendance(attMap);
    } catch {} finally { setLoading(false); }
  }, [selectedClass, selectedDate, isStudent]);

  useEffect(() => { fetchClassData(); }, [fetchClassData]);

  const setStatus = (studentId, status) => setAttendance(prev => ({ ...prev, [studentId]: status }));

  const markAll = (status) => {
    const updated = {};
    students.forEach(s => { updated[s.id] = status; });
    setAttendance(updated);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const records = students.map(s => ({ studentId: s.id, studentName: s.name, rollNumber: s.rollNumber, status: attendance[s.id] || 'present' }));
      await api.post('/attendance/mark', { classId: selectedClass, date: selectedDate, records });
      toast.success('Attendance saved successfully!');
      fetchClassData();
    } catch { toast.error('Failed to save attendance'); } finally { setSaving(false); }
  };

  const summary = { present: 0, absent: 0, late: 0 };
  Object.values(attendance).forEach(s => { if (summary[s] !== undefined) summary[s]++; });

  if (loading && !students.length && !myAttendance.length) return <LoadingScreen />;

  // Student view — show own attendance
  if (isStudent) {
    const presentCount = myAttendance.filter(a => a.status === 'present').length;
    const totalCount = myAttendance.length;
    const pct = totalCount ? Math.round((presentCount / totalCount) * 100) : 0;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.03em' }}>My Attendance</h1>
          <p style={{ fontSize: 14, color: '#64748b', margin: '2px 0 0' }}>Your attendance record</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
          {[['Total Days', totalCount, '#4f46e5'], ['Present', presentCount, '#10b981'], ['Absent', myAttendance.filter(a => a.status === 'absent').length, '#ef4444'], ['Percentage', `${pct}%`, pct >= 75 ? '#10b981' : '#ef4444']].map(([label, value, color]) => (
            <div key={label} style={{ background: '#fff', borderRadius: 12, padding: 20, border: '1px solid #e2e8f0' }}>
              <p style={{ fontSize: 12, color: '#64748b', margin: 0, fontWeight: 600, textTransform: 'uppercase' }}>{label}</p>
              <p style={{ fontSize: 28, fontWeight: 800, color, margin: '4px 0 0' }}>{value}</p>
            </div>
          ))}
        </div>
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr>{['Date', 'Class', 'Status'].map(h => <th key={h} style={{ padding: '12px 16px', fontWeight: 700, color: '#475569', background: '#f8fafc', textAlign: 'left', fontSize: 12, textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
            <tbody>{myAttendance.length ? myAttendance.map(a => (
              <tr key={a.id}><td style={{ padding: '12px 16px', borderBottom: '1px solid #f1f5f9', fontSize: 14 }}>{a.date}</td><td style={{ padding: '12px 16px', borderBottom: '1px solid #f1f5f9', fontSize: 14 }}>{a.className}</td><td style={{ padding: '12px 16px', borderBottom: '1px solid #f1f5f9' }}><StatusBadge status={a.status} /></td></tr>
            )) : <tr><td colSpan={3} style={{ padding: 40, textAlign: 'center', color: '#94a3b8' }}>No attendance records found</td></tr>}</tbody>
          </table>
        </div>
      </div>
    );
  }

  // Admin/Teacher view
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.03em' }}>Attendance</h1>
          <p style={{ fontSize: 14, color: '#64748b', margin: '2px 0 0' }}>Mark and track student attendance</p>
        </div>
        <Button icon={HiOutlineClipboardCheck} onClick={handleSave} isLoading={saving} disabled={!students.length}>Save Attendance</Button>
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 14, background: '#fff' }}>
          {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 14, background: '#fff' }} />
        <div style={{ display: 'flex', gap: 8, marginLeft: 8 }}>
          <button onClick={() => markAll('present')} style={{ ...btnBase, background: '#f0fdf4', color: '#16a34a', borderColor: '#bbf7d0' }}>All Present</button>
          <button onClick={() => markAll('absent')} style={{ ...btnBase, background: '#fef2f2', color: '#ef4444', borderColor: '#fecaca' }}>All Absent</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
        {[['Present', summary.present, '#10b981'], ['Absent', summary.absent, '#ef4444'], ['Late', summary.late, '#f59e0b'], ['Total', students.length, '#4f46e5']].map(([l, v, c]) => (
          <div key={l} style={{ background: '#fff', borderRadius: 10, padding: '12px 16px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: '#64748b', fontWeight: 500 }}>{l}</span>
            <span style={{ fontSize: 20, fontWeight: 800, color: c }}>{v}</span>
          </div>
        ))}
      </div>

      {students.length === 0 ? <EmptyState description="No students found in this class." /> : (
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr>{['#', 'Roll No', 'Student Name', 'Status'].map(h => <th key={h} style={{ padding: '12px 16px', fontWeight: 700, color: '#475569', background: '#f8fafc', textAlign: 'left', fontSize: 12, textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
            <tbody>
              {students.map((s, idx) => (
                <tr key={s.id} style={{ background: attendance[s.id] === 'absent' ? '#fef2f2' : attendance[s.id] === 'late' ? '#fffbeb' : 'transparent' }}>
                  <td style={{ padding: '10px 16px', borderBottom: '1px solid #f1f5f9', fontSize: 14, color: '#64748b' }}>{idx + 1}</td>
                  <td style={{ padding: '10px 16px', borderBottom: '1px solid #f1f5f9', fontSize: 14, fontWeight: 600 }}>{s.rollNumber}</td>
                  <td style={{ padding: '10px 16px', borderBottom: '1px solid #f1f5f9', fontSize: 14, fontWeight: 500, color: '#0f172a' }}>{s.name}</td>
                  <td style={{ padding: '10px 16px', borderBottom: '1px solid #f1f5f9' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {[['present', '#10b981', '#f0fdf4', '#bbf7d0', HiOutlineCheck, 'P'], ['absent', '#ef4444', '#fef2f2', '#fecaca', HiOutlineX, 'A'], ['late', '#f59e0b', '#fffbeb', '#fde68a', HiOutlineClock, 'L']].map(([st, color, bg, border, Icon, label]) => (
                        <button key={st} onClick={() => setStatus(s.id, st)} style={{ ...btnBase, background: attendance[s.id] === st ? color : bg, color: attendance[s.id] === st ? '#fff' : color, borderColor: attendance[s.id] === st ? color : border }}>
                          <Icon size={14} /> {label}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
