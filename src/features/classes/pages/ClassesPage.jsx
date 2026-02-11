import { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import api from '@services/api/axiosInstance';
import { DataTable } from '@components/common/DataTable/DataTable';
import { SearchBar } from '@components/common/SearchBar/SearchBar';
import { Button } from '@components/common/Button/Button';
import { Modal } from '@components/common/Modal/Modal';
import { FormField } from '@components/common/FormField/FormField';
import { StatusBadge } from '@components/common/StatusBadge/StatusBadge';
import { ConfirmDialog } from '@components/common/ConfirmDialog/ConfirmDialog';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi';
import toast from 'react-hot-toast';

export default function ClassesPage() {
  const { user } = useSelector((s) => s.auth);
  const isAdmin = user?.role === 'admin';
  const [data, setData] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState({ name: '', grade: '', section: '', teacherId: '', room: '' });
  const [saving, setSaving] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/classes', { params: { search, limit: 50 } });
      setData(res.data?.classes || res.data || []);
    } catch {} finally { setLoading(false); }
  }, [search]);

  useEffect(() => { fetchData(); }, [fetchData]);
  useEffect(() => {
    if (isAdmin) api.get('/teachers', { params: { limit: 50 } }).then(res => setTeachers(res.data?.teachers || [])).catch(() => {});
  }, [isAdmin]);

  const openCreate = () => { setEditing(null); setForm({ name: '', grade: '', section: '', teacherId: '', room: '' }); setModalOpen(true); };
  const openEdit = (row) => { setEditing(row); setForm({ name: row.name, grade: row.grade, section: row.section, teacherId: row.teacherId || '', room: row.room || '' }); setModalOpen(true); };

  const handleSave = async () => {
    if (!form.name || !form.grade || !form.section) { toast.error('Please fill required fields'); return; }
    setSaving(true);
    try {
      if (editing) { await api.put(`/classes/${editing.id}`, form); toast.success('Class updated'); }
      else { await api.post('/classes', form); toast.success('Class created'); }
      setModalOpen(false); fetchData();
    } catch { toast.error('Failed to save'); } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await api.delete(`/classes/${deleteId}`); toast.success('Class deleted'); setDeleteId(null); fetchData(); }
    catch { toast.error('Failed to delete'); }
  };

  const columns = [
    { key: 'name', label: 'Class Name', render: (v) => <span style={{ fontWeight: 600, color: '#0f172a' }}>{v}</span> },
    { key: 'grade', label: 'Grade' },
    { key: 'section', label: 'Section' },
    { key: 'teacherName', label: 'Class Teacher' },
    { key: 'room', label: 'Room' },
    { key: 'studentCount', label: 'Students', render: (v) => <span style={{ fontWeight: 600, color: '#4f46e5' }}>{v}</span> },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v || 'active'} /> },
    ...(isAdmin ? [{ key: 'actions', label: 'Actions', width: '100px', render: (_, row) => (
      <div style={{ display: 'flex', gap: 4 }}>
        <button onClick={(e) => { e.stopPropagation(); openEdit(row); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, background: '#f1f5f9', border: 'none', borderRadius: 8, color: '#475569', cursor: 'pointer', fontSize: 16 }}><HiOutlinePencil /></button>
        <button onClick={(e) => { e.stopPropagation(); setDeleteId(row.id); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, background: '#fef2f2', border: 'none', borderRadius: 8, color: '#ef4444', cursor: 'pointer', fontSize: 16 }}><HiOutlineTrash /></button>
      </div>
    )}] : []),
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.03em' }}>Classes</h1>
          <p style={{ fontSize: 14, color: '#64748b', margin: '2px 0 0' }}>Manage classes and sections</p>
        </div>
        {isAdmin && <Button icon={HiOutlinePlus} onClick={openCreate}>Add Class</Button>}
      </div>
      <div style={{ width: 320 }}><SearchBar value={search} onChange={setSearch} placeholder="Search classes..." /></div>
      <DataTable columns={columns} data={data} isLoading={loading} />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Class' : 'Add New Class'} size="md">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <FormField label="Class Name" name="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Class 10-A" required />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <FormField label="Grade" name="grade" value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} placeholder="e.g. 10" required />
            <FormField label="Section" name="section" value={form.section} onChange={(e) => setForm({ ...form, section: e.target.value })} placeholder="e.g. A" required />
          </div>
          <FormField label="Class Teacher" name="teacherId" type="select" value={form.teacherId} onChange={(e) => setForm({ ...form, teacherId: e.target.value })} options={teachers.map(t => ({ value: t.id, label: `${t.firstName} ${t.lastName} - ${t.subject}` }))} placeholder="Select teacher" />
          <FormField label="Room" name="room" value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} placeholder="e.g. Room 101" />
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} isLoading={saving}>{editing ? 'Update' : 'Create'}</Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Class" message="Are you sure you want to delete this class?" confirmText="Delete" />
    </div>
  );
}
