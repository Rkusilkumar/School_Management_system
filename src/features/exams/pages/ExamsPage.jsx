import { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import api from '@services/api/axiosInstance';
import { DataTable } from '@components/common/DataTable/DataTable';
import { Button } from '@components/common/Button/Button';
import { Modal } from '@components/common/Modal/Modal';
import { FormField } from '@components/common/FormField/FormField';
import { StatusBadge } from '@components/common/StatusBadge/StatusBadge';
import { ConfirmDialog } from '@components/common/ConfirmDialog/ConfirmDialog';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineEye } from 'react-icons/hi';
import { formatDate } from '@utils/formatters';
import toast from 'react-hot-toast';

export default function ExamsPage() {
  const { user } = useSelector((s) => s.auth);
  const isAdmin = user?.role === 'admin';
  const isStudent = user?.role === 'student';
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [resultsModal, setResultsModal] = useState(null);
  const [results, setResults] = useState([]);
  const [editing, setEditing] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: '', type: 'unit', startDate: '', endDate: '', status: 'upcoming', totalMarks: 100, passingMarks: 35 });
  const [myResults, setMyResults] = useState([]);

  const fetchExams = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/exams');
      setExams(res.data?.exams || []);
      if (isStudent) {
        const rRes = await api.get(`/students/${user.id}/results`);
        setMyResults(rRes.data || []);
      }
    } catch {} finally { setLoading(false); }
  }, [isStudent, user]);

  useEffect(() => { fetchExams(); }, [fetchExams]);

  const openCreate = () => { setEditing(null); setForm({ name: '', type: 'unit', startDate: '', endDate: '', status: 'upcoming', totalMarks: 100, passingMarks: 35 }); setModalOpen(true); };
  const openEdit = (row) => { setEditing(row); setForm({ name: row.name, type: row.type, startDate: row.startDate, endDate: row.endDate, status: row.status, totalMarks: row.totalMarks, passingMarks: row.passingMarks }); setModalOpen(true); };

  const viewResults = async (exam) => {
    try {
      const res = await api.get(`/exams/${exam.id}/results`);
      setResults(res.data || []);
      setResultsModal(exam);
    } catch { toast.error('Failed to load results'); }
  };

  const handleSave = async () => {
    if (!form.name || !form.startDate) { toast.error('Please fill required fields'); return; }
    setSaving(true);
    try {
      if (editing) { await api.put(`/exams/${editing.id}`, form); toast.success('Exam updated'); }
      else { await api.post('/exams', form); toast.success('Exam created'); }
      setModalOpen(false); fetchExams();
    } catch { toast.error('Failed to save'); } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await api.delete(`/exams/${deleteId}`); toast.success('Exam deleted'); setDeleteId(null); fetchExams(); }
    catch { toast.error('Failed to delete'); }
  };

  // Student: show results view
  if (isStudent) {
    const examGroups = {};
    myResults.forEach(r => { if (!examGroups[r.examName]) examGroups[r.examName] = []; examGroups[r.examName].push(r); });

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.03em' }}>My Results</h1>
          <p style={{ fontSize: 14, color: '#64748b', margin: '2px 0 0' }}>View your exam results</p>
        </div>
        {Object.keys(examGroups).length === 0 ? (
          <div style={{ background: '#fff', borderRadius: 16, padding: 40, border: '1px solid #e2e8f0', textAlign: 'center', color: '#94a3b8' }}>No results available yet.</div>
        ) : Object.entries(examGroups).map(([examName, rList]) => {
          const total = rList.reduce((s, r) => s + r.marksObtained, 0);
          const maxTotal = rList.reduce((s, r) => s + r.totalMarks, 0);
          const pct = Math.round((total / maxTotal) * 100);
          return (
            <div key={examName} style={{ background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#0f172a' }}>{examName}</h3>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: '#4f46e5' }}>{total}/{maxTotal}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: pct >= 60 ? '#10b981' : pct >= 35 ? '#f59e0b' : '#ef4444', background: pct >= 60 ? '#f0fdf4' : pct >= 35 ? '#fffbeb' : '#fef2f2', padding: '4px 10px', borderRadius: 20 }}>{pct}%</span>
                </div>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr>{['Subject', 'Marks', 'Grade', 'Status'].map(h => <th key={h} style={{ padding: '10px 20px', fontWeight: 700, color: '#475569', background: '#f8fafc', textAlign: 'left', fontSize: 12, textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
                <tbody>{rList.map(r => (
                  <tr key={r.id}>
                    <td style={{ padding: '10px 20px', borderBottom: '1px solid #f1f5f9', fontSize: 14, fontWeight: 500 }}>{r.subject}</td>
                    <td style={{ padding: '10px 20px', borderBottom: '1px solid #f1f5f9', fontSize: 14, fontWeight: 700, color: '#4f46e5' }}>{r.marksObtained}/{r.totalMarks}</td>
                    <td style={{ padding: '10px 20px', borderBottom: '1px solid #f1f5f9' }}><span style={{ fontWeight: 700, color: '#7c3aed' }}>{r.grade}</span></td>
                    <td style={{ padding: '10px 20px', borderBottom: '1px solid #f1f5f9' }}><StatusBadge status={r.status === 'pass' ? 'active' : 'error'} label={r.status === 'pass' ? 'Pass' : 'Fail'} /></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          );
        })}
      </div>
    );
  }

  // Admin/Teacher view
  const columns = [
    { key: 'name', label: 'Exam Name', render: (v) => <span style={{ fontWeight: 600, color: '#0f172a' }}>{v}</span> },
    { key: 'type', label: 'Type', render: (v) => <StatusBadge status="info" label={v?.charAt(0).toUpperCase() + v?.slice(1)} /> },
    { key: 'startDate', label: 'Start Date', render: (v) => formatDate(v) },
    { key: 'endDate', label: 'End Date', render: (v) => formatDate(v) },
    { key: 'totalMarks', label: 'Total Marks' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v === 'completed' ? 'active' : v === 'upcoming' ? 'warning' : 'info'} label={v?.charAt(0).toUpperCase() + v?.slice(1)} /> },
    { key: 'actions', label: 'Actions', width: '140px', render: (_, row) => (
      <div style={{ display: 'flex', gap: 4 }}>
        <button onClick={(e) => { e.stopPropagation(); viewResults(row); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, background: '#f1f5f9', border: 'none', borderRadius: 8, color: '#475569', cursor: 'pointer', fontSize: 16 }} title="View Results"><HiOutlineEye /></button>
        {isAdmin && <>
          <button onClick={(e) => { e.stopPropagation(); openEdit(row); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, background: '#f1f5f9', border: 'none', borderRadius: 8, color: '#475569', cursor: 'pointer', fontSize: 16 }}><HiOutlinePencil /></button>
          <button onClick={(e) => { e.stopPropagation(); setDeleteId(row.id); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, background: '#fef2f2', border: 'none', borderRadius: 8, color: '#ef4444', cursor: 'pointer', fontSize: 16 }}><HiOutlineTrash /></button>
        </>}
      </div>
    )},
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.03em' }}>Exams</h1>
          <p style={{ fontSize: 14, color: '#64748b', margin: '2px 0 0' }}>Manage examinations and results</p>
        </div>
        {isAdmin && <Button icon={HiOutlinePlus} onClick={openCreate}>Create Exam</Button>}
      </div>

      <DataTable columns={columns} data={exams} isLoading={loading} />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Exam' : 'Create New Exam'} size="md">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <FormField label="Exam Name" name="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Mid-Term Examination" required />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <FormField label="Type" name="type" type="select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} options={[{ value: 'unit', label: 'Unit Test' }, { value: 'midterm', label: 'Mid-Term' }, { value: 'quarterly', label: 'Quarterly' }, { value: 'halfyearly', label: 'Half Yearly' }, { value: 'annual', label: 'Annual' }]} />
            <FormField label="Status" name="status" type="select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} options={[{ value: 'upcoming', label: 'Upcoming' }, { value: 'ongoing', label: 'Ongoing' }, { value: 'completed', label: 'Completed' }]} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <FormField label="Start Date" name="startDate" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required />
            <FormField label="End Date" name="endDate" type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <FormField label="Total Marks" name="totalMarks" type="number" value={form.totalMarks} onChange={(e) => setForm({ ...form, totalMarks: Number(e.target.value) })} />
            <FormField label="Passing Marks" name="passingMarks" type="number" value={form.passingMarks} onChange={(e) => setForm({ ...form, passingMarks: Number(e.target.value) })} />
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} isLoading={saving}>{editing ? 'Update' : 'Create'}</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={!!resultsModal} onClose={() => setResultsModal(null)} title={`Results — ${resultsModal?.name}`} size="lg">
        {results.length === 0 ? <p style={{ textAlign: 'center', color: '#94a3b8', padding: 20 }}>No results recorded for this exam yet.</p> : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr>{['Student', 'Class', 'Subject', 'Marks', 'Grade', 'Status'].map(h => <th key={h} style={{ padding: '10px 14px', fontWeight: 700, color: '#475569', background: '#f8fafc', textAlign: 'left', fontSize: 12, textTransform: 'uppercase', borderBottom: '1px solid #e2e8f0' }}>{h}</th>)}</tr></thead>
              <tbody>{results.map(r => (
                <tr key={r.id}>
                  <td style={{ padding: '10px 14px', borderBottom: '1px solid #f1f5f9', fontWeight: 500, fontSize: 14 }}>{r.studentName}</td>
                  <td style={{ padding: '10px 14px', borderBottom: '1px solid #f1f5f9', fontSize: 13, color: '#64748b' }}>{r.className}</td>
                  <td style={{ padding: '10px 14px', borderBottom: '1px solid #f1f5f9', fontSize: 14 }}>{r.subject}</td>
                  <td style={{ padding: '10px 14px', borderBottom: '1px solid #f1f5f9', fontWeight: 700, color: '#4f46e5', fontSize: 14 }}>{r.marksObtained}/{r.totalMarks}</td>
                  <td style={{ padding: '10px 14px', borderBottom: '1px solid #f1f5f9', fontWeight: 700, color: '#7c3aed' }}>{r.grade}</td>
                  <td style={{ padding: '10px 14px', borderBottom: '1px solid #f1f5f9' }}><StatusBadge status={r.status === 'pass' ? 'active' : 'error'} label={r.status === 'pass' ? 'Pass' : 'Fail'} /></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Modal>

      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Exam" message="Are you sure you want to delete this exam?" confirmText="Delete" />
    </div>
  );
}
