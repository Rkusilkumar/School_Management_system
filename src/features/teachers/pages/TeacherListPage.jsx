import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTeachers, deleteTeacher, setTeacherPage } from '../slices/teacherSlice';
import { DataTable } from '@components/common/DataTable/DataTable';
import { SearchBar } from '@components/common/SearchBar/SearchBar';
import { Button } from '@components/common/Button/Button';
import { Avatar } from '@components/common/Avatar/Avatar';
import { StatusBadge } from '@components/common/StatusBadge/StatusBadge';
import { Modal } from '@components/common/Modal/Modal';
import { FormField } from '@components/common/FormField/FormField';
import { ConfirmDialog } from '@components/common/ConfirmDialog/ConfirmDialog';
import { useDebounce } from '@hooks/useDebounce';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineEye } from 'react-icons/hi';
import api from '@services/api/axiosInstance';
import toast from 'react-hot-toast';

export default function TeacherListPage() {
  const dispatch = useDispatch();
  const { list, pagination, isLoading } = useSelector((state) => state.teachers);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewOpen, setViewOpen] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', subject: '', qualification: '', experience: '', gender: '', address: '' });
  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => { dispatch(fetchTeachers({ page: pagination.page, limit: pagination.limit, search: debouncedSearch })); }, [dispatch, pagination.page, debouncedSearch]);

  const openCreate = () => { setEditing(null); setForm({ firstName: '', lastName: '', email: '', phone: '', subject: '', qualification: '', experience: '', gender: '', address: '' }); setModalOpen(true); };
  const openEdit = (row) => { setEditing(row); setForm({ firstName: row.firstName || '', lastName: row.lastName || '', email: row.email || '', phone: row.phone || '', subject: row.subject || '', qualification: row.qualification || '', experience: row.experience || '', gender: row.gender || '', address: row.address || '' }); setModalOpen(true); };

  const handleSave = async () => {
    if (!form.firstName || !form.lastName || !form.email) { toast.error('Please fill required fields'); return; }
    setSaving(true);
    try {
      if (editing) { await api.put(`/teachers/${editing.id}`, { ...form, status: 'active' }); toast.success('Teacher updated'); }
      else { await api.post('/teachers', { ...form, status: 'active', joinDate: new Date().toISOString().split('T')[0] }); toast.success('Teacher created'); }
      setModalOpen(false); dispatch(fetchTeachers({ page: pagination.page, limit: pagination.limit, search: debouncedSearch }));
    } catch { toast.error('Failed to save'); } finally { setSaving(false); }
  };

  const handleDelete = useCallback(async () => {
    if (!deleteId) return;
    await dispatch(deleteTeacher(deleteId));
    setDeleteId(null);
  }, [deleteId, dispatch]);

  const viewTeacher = async (row) => {
    try { const res = await api.get(`/teachers/${row.id}`); setViewOpen(res.data || row); }
    catch { setViewOpen(row); }
  };

  const columns = [
    { key: 'name', label: 'Teacher', render: (_, row) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Avatar name={row.firstName ? `${row.firstName} ${row.lastName}` : row.name} size="sm" />
        <div><span style={{ display: 'block', fontWeight: 600, color: '#0f172a', fontSize: 14 }}>{row.firstName ? `${row.firstName} ${row.lastName}` : row.name}</span><span style={{ fontSize: 12, color: '#94a3b8' }}>{row.email}</span></div>
      </div>
    )},
    { key: 'subject', label: 'Subject', render: (v) => <span style={{ fontWeight: 500, color: '#4f46e5' }}>{v}</span> },
    { key: 'phone', label: 'Phone' },
    { key: 'experience', label: 'Experience' },
    { key: 'status', label: 'Status', render: (val) => <StatusBadge status={val || 'active'} /> },
    { key: 'actions', label: 'Actions', width: '140px', render: (_, row) => (
      <div style={{ display: 'flex', gap: 4 }}>
        <button onClick={(e) => { e.stopPropagation(); viewTeacher(row); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, background: '#f1f5f9', border: 'none', borderRadius: 8, color: '#475569', cursor: 'pointer', fontSize: 16 }} title="View"><HiOutlineEye /></button>
        <button onClick={(e) => { e.stopPropagation(); openEdit(row); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, background: '#f1f5f9', border: 'none', borderRadius: 8, color: '#475569', cursor: 'pointer', fontSize: 16 }} title="Edit"><HiOutlinePencil /></button>
        <button onClick={(e) => { e.stopPropagation(); setDeleteId(row.id); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, background: '#fef2f2', border: 'none', borderRadius: 8, color: '#ef4444', cursor: 'pointer', fontSize: 16 }} title="Delete"><HiOutlineTrash /></button>
      </div>
    )},
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.03em' }}>Teachers</h1>
          <p style={{ fontSize: 14, color: '#64748b', margin: '2px 0 0' }}>Manage all teachers</p>
        </div>
        <Button icon={HiOutlinePlus} onClick={openCreate}>Add Teacher</Button>
      </div>
      <div style={{ width: 320 }}><SearchBar value={search} onChange={setSearch} placeholder="Search teachers..." /></div>
      <DataTable columns={columns} data={list} isLoading={isLoading} currentPage={pagination.page} totalPages={Math.ceil(pagination.total / pagination.limit)} onPageChange={(p) => dispatch(setTeacherPage(p))} />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Teacher' : 'Add New Teacher'} size="lg">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <FormField label="First Name" name="firstName" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} required />
            <FormField label="Last Name" name="lastName" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <FormField label="Email" name="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <FormField label="Phone" name="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <FormField label="Subject" name="subject" type="select" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} options={['Mathematics', 'English', 'Science', 'Social Science', 'Tamil', 'Computer Science', 'Physical Education', 'Art'].map(s => ({ value: s, label: s }))} />
            <FormField label="Gender" name="gender" type="select" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} options={[{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }]} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <FormField label="Qualification" name="qualification" value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} placeholder="e.g. M.Sc Mathematics" />
            <FormField label="Experience" name="experience" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} placeholder="e.g. 10 years" />
          </div>
          <FormField label="Address" name="address" type="textarea" rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} isLoading={saving}>{editing ? 'Update' : 'Create'}</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={!!viewOpen} onClose={() => setViewOpen(null)} title="Teacher Details" size="md">
        {viewOpen && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <Avatar name={viewOpen.firstName ? `${viewOpen.firstName} ${viewOpen.lastName}` : viewOpen.name} size="lg" />
              <div>
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{viewOpen.firstName ? `${viewOpen.firstName} ${viewOpen.lastName}` : viewOpen.name}</h3>
                <p style={{ margin: '2px 0', color: '#64748b', fontSize: 14 }}>{viewOpen.email}</p>
                <StatusBadge status={viewOpen.status || 'active'} />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[['Subject', viewOpen.subject], ['Phone', viewOpen.phone], ['Gender', viewOpen.gender], ['Qualification', viewOpen.qualification], ['Experience', viewOpen.experience], ['Join Date', viewOpen.joinDate], ['Address', viewOpen.address]].map(([l, v]) => (
                <div key={l}><p style={{ fontSize: 12, color: '#94a3b8', margin: '0 0 4px', fontWeight: 600, textTransform: 'uppercase' }}>{l}</p><p style={{ fontSize: 14, color: '#1e293b', margin: 0, fontWeight: 500 }}>{v || '\u2014'}</p></div>
              ))}
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Teacher" message="Are you sure you want to delete this teacher?" confirmText="Delete" />
    </div>
  );
}
