import { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import api from '@services/api/axiosInstance';
import { Button } from '@components/common/Button/Button';
import { Modal } from '@components/common/Modal/Modal';
import { FormField } from '@components/common/FormField/FormField';
import { StatusBadge } from '@components/common/StatusBadge/StatusBadge';
import { ConfirmDialog } from '@components/common/ConfirmDialog/ConfirmDialog';
import { EmptyState } from '@components/common/EmptyState/EmptyState';
import { LoadingScreen } from '@components/common/LoadingScreen/LoadingScreen';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineBell } from 'react-icons/hi';
import { formatDate, formatRelativeTime } from '@utils/formatters';
import toast from 'react-hot-toast';

const priorityColors = { high: '#ef4444', medium: '#f59e0b', low: '#10b981' };
const categoryColors = { general: '#4f46e5', event: '#7c3aed', academic: '#06b6d4', holiday: '#f59e0b', urgent: '#ef4444' };

export default function NoticesPage() {
  const { user } = useSelector((s) => s.auth);
  const isAdmin = user?.role === 'admin';
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(null);
  const [editing, setEditing] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', category: 'general', priority: 'medium', targetRoles: ['admin', 'teacher', 'student'] });

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/notices');
      setNotices(res.data?.notices || []);
    } catch {} finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const openCreate = () => { setEditing(null); setForm({ title: '', content: '', category: 'general', priority: 'medium', targetRoles: ['admin', 'teacher', 'student'] }); setModalOpen(true); };
  const openEdit = (n) => { setEditing(n); setForm({ title: n.title, content: n.content, category: n.category, priority: n.priority, targetRoles: n.targetRoles || [] }); setModalOpen(true); };

  const handleSave = async () => {
    if (!form.title || !form.content) { toast.error('Please fill title and content'); return; }
    setSaving(true);
    try {
      if (editing) { await api.put(`/notices/${editing.id}`, form); toast.success('Notice updated'); }
      else { await api.post('/notices', form); toast.success('Notice published'); }
      setModalOpen(false); fetchData();
    } catch { toast.error('Failed to save'); } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await api.delete(`/notices/${deleteId}`); toast.success('Notice deleted'); setDeleteId(null); fetchData(); }
    catch { toast.error('Failed to delete'); }
  };

  const toggleRole = (role) => {
    setForm(prev => ({
      ...prev,
      targetRoles: prev.targetRoles.includes(role) ? prev.targetRoles.filter(r => r !== role) : [...prev.targetRoles, role]
    }));
  };

  if (loading) return <LoadingScreen />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.03em' }}>Notices</h1>
          <p style={{ fontSize: 14, color: '#64748b', margin: '2px 0 0' }}>{isAdmin ? 'Create and manage announcements' : 'School announcements and updates'}</p>
        </div>
        {isAdmin && <Button icon={HiOutlinePlus} onClick={openCreate}>Create Notice</Button>}
      </div>

      {notices.length === 0 ? <EmptyState icon={HiOutlineBell} title="No Notices" description="No announcements at this time." /> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {notices.map(n => (
            <div key={n.id} onClick={() => setViewOpen(n)} style={{ background: '#fff', borderRadius: 14, border: '1px solid #e2e8f0', padding: '20px 24px', cursor: 'pointer', transition: 'all 0.2s', borderLeft: `4px solid ${priorityColors[n.priority] || '#4f46e5'}` }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: categoryColors[n.category] || '#4f46e5', background: (categoryColors[n.category] || '#4f46e5') + '14', padding: '2px 8px', borderRadius: 6, textTransform: 'uppercase' }}>{n.category}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: priorityColors[n.priority], textTransform: 'uppercase' }}>{n.priority} priority</span>
                  </div>
                  <h3 style={{ margin: '0 0 4px', fontSize: 16, fontWeight: 700, color: '#0f172a' }}>{n.title}</h3>
                  <p style={{ margin: 0, fontSize: 13, color: '#64748b', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{n.content}</p>
                  <div style={{ display: 'flex', gap: 12, marginTop: 10, alignItems: 'center' }}>
                    <span style={{ fontSize: 12, color: '#94a3b8' }}>By {n.author}</span>
                    <span style={{ fontSize: 12, color: '#94a3b8' }}>•</span>
                    <span style={{ fontSize: 12, color: '#94a3b8' }}>{formatRelativeTime(n.createdAt)}</span>
                    {n.targetRoles?.map(r => <span key={r} style={{ fontSize: 10, fontWeight: 600, color: '#64748b', background: '#f1f5f9', padding: '2px 6px', borderRadius: 4, textTransform: 'capitalize' }}>{r}</span>)}
                  </div>
                </div>
                {isAdmin && (
                  <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
                    <button onClick={(e) => { e.stopPropagation(); openEdit(n); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, background: '#f1f5f9', border: 'none', borderRadius: 8, color: '#475569', cursor: 'pointer', fontSize: 16 }}><HiOutlinePencil /></button>
                    <button onClick={(e) => { e.stopPropagation(); setDeleteId(n.id); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, background: '#fef2f2', border: 'none', borderRadius: 8, color: '#ef4444', cursor: 'pointer', fontSize: 16 }}><HiOutlineTrash /></button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={!!viewOpen} onClose={() => setViewOpen(null)} title={viewOpen?.title} size="md">
        {viewOpen && (
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <StatusBadge status="info" label={viewOpen.category} />
              <StatusBadge status={viewOpen.priority === 'high' ? 'error' : viewOpen.priority === 'medium' ? 'warning' : 'success'} label={`${viewOpen.priority} priority`} />
            </div>
            <div style={{ whiteSpace: 'pre-wrap', fontSize: 14, color: '#334155', lineHeight: 1.7 }}>{viewOpen.content}</div>
            <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#94a3b8' }}>
              <span>By {viewOpen.author}</span>
              <span>{formatDate(viewOpen.createdAt)}</span>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Notice' : 'Create Notice'} size="md">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <FormField label="Title" name="title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Notice title" required />
          <FormField label="Content" name="content" type="textarea" rows={6} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} placeholder="Write the notice content..." required />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <FormField label="Category" name="category" type="select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} options={[{ value: 'general', label: 'General' }, { value: 'academic', label: 'Academic' }, { value: 'event', label: 'Event' }, { value: 'holiday', label: 'Holiday' }, { value: 'urgent', label: 'Urgent' }]} />
            <FormField label="Priority" name="priority" type="select" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} options={[{ value: 'low', label: 'Low' }, { value: 'medium', label: 'Medium' }, { value: 'high', label: 'High' }]} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#334155', display: 'block', marginBottom: 8 }}>Target Audience</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {['admin', 'teacher', 'student'].map(role => (
                <button key={role} onClick={() => toggleRole(role)} style={{ padding: '6px 14px', borderRadius: 8, border: '2px solid', borderColor: form.targetRoles.includes(role) ? '#4f46e5' : '#e2e8f0', background: form.targetRoles.includes(role) ? '#4f46e5' : '#fff', color: form.targetRoles.includes(role) ? '#fff' : '#64748b', cursor: 'pointer', fontSize: 13, fontWeight: 600, textTransform: 'capitalize' }}>{role}</button>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} isLoading={saving}>{editing ? 'Update' : 'Publish'}</Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Notice" message="Are you sure you want to delete this notice?" confirmText="Delete" />
    </div>
  );
}
