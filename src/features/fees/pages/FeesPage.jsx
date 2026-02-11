import { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import api from '@services/api/axiosInstance';
import { DataTable } from '@components/common/DataTable/DataTable';
import { SearchBar } from '@components/common/SearchBar/SearchBar';
import { Button } from '@components/common/Button/Button';
import { Modal } from '@components/common/Modal/Modal';
import { FormField } from '@components/common/FormField/FormField';
import { StatusBadge } from '@components/common/StatusBadge/StatusBadge';
import { HiOutlinePlus, HiOutlineCash } from 'react-icons/hi';
import { formatCurrency, formatDate } from '@utils/formatters';
import toast from 'react-hot-toast';

export default function FeesPage() {
  const { user } = useSelector((s) => s.auth);
  const isAdmin = user?.role === 'admin';
  const isStudent = user?.role === 'student';
  const [data, setData] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(null);
  const [form, setForm] = useState({ studentId: '', type: 'Tuition Fee', amount: '', dueDate: '', term: 'Term 1' });
  const [payAmount, setPayAmount] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (isStudent) params.studentId = user.id;
      if (filter) params.status = filter;
      const res = await api.get('/fees', { params });
      setData(res.data?.fees || []);
    } catch {} finally { setLoading(false); }
  }, [isStudent, user, filter]);

  useEffect(() => { fetchData(); }, [fetchData]);
  useEffect(() => {
    if (isAdmin) api.get('/students', { params: { limit: 100 } }).then(res => setStudents(res.data?.students || [])).catch(() => {});
  }, [isAdmin]);

  const handleCreate = async () => {
    if (!form.studentId || !form.amount) { toast.error('Please fill required fields'); return; }
    setSaving(true);
    try {
      await api.post('/fees', { ...form, amount: Number(form.amount) });
      toast.success('Fee record created');
      setCreateOpen(false); setForm({ studentId: '', type: 'Tuition Fee', amount: '', dueDate: '', term: 'Term 1' }); fetchData();
    } catch { toast.error('Failed to create'); } finally { setSaving(false); }
  };

  const handlePayment = async () => {
    if (!payAmount || Number(payAmount) <= 0) { toast.error('Enter valid amount'); return; }
    setSaving(true);
    try {
      await api.post('/fees/payment', { feeId: paymentOpen.id, amount: Number(payAmount) });
      toast.success('Payment recorded');
      setPaymentOpen(null); setPayAmount(''); fetchData();
    } catch { toast.error('Failed to record payment'); } finally { setSaving(false); }
  };

  const filteredData = search ? data.filter(f => f.studentName?.toLowerCase().includes(search.toLowerCase()) || f.rollNumber?.toLowerCase().includes(search.toLowerCase())) : data;

  const totalAmount = data.reduce((s, f) => s + f.amount, 0);
  const totalPaid = data.reduce((s, f) => s + f.paid, 0);
  const totalPending = data.reduce((s, f) => s + f.balance, 0);

  const columns = [
    ...(isStudent ? [] : [{ key: 'studentName', label: 'Student', render: (v, row) => <div><span style={{ fontWeight: 600, color: '#0f172a', display: 'block', fontSize: 14 }}>{v}</span><span style={{ fontSize: 12, color: '#94a3b8' }}>{row.rollNumber} • {row.className}</span></div> }]),
    { key: 'type', label: 'Fee Type', render: (v) => <span style={{ fontWeight: 500 }}>{v}</span> },
    { key: 'term', label: 'Term' },
    { key: 'amount', label: 'Amount', render: (v) => <span style={{ fontWeight: 600, color: '#0f172a' }}>{formatCurrency(v)}</span> },
    { key: 'paid', label: 'Paid', render: (v) => <span style={{ fontWeight: 600, color: '#10b981' }}>{formatCurrency(v)}</span> },
    { key: 'balance', label: 'Balance', render: (v) => <span style={{ fontWeight: 600, color: v > 0 ? '#ef4444' : '#10b981' }}>{formatCurrency(v)}</span> },
    { key: 'dueDate', label: 'Due Date', render: (v) => formatDate(v) },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v} /> },
    ...(isAdmin ? [{ key: 'actions', label: 'Action', width: '80px', render: (_, row) => row.status !== 'paid' ? (
      <button onClick={(e) => { e.stopPropagation(); setPaymentOpen(row); setPayAmount(String(row.balance)); }} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 12px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 8, color: '#16a34a', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}><HiOutlineCash size={14} /> Pay</button>
    ) : null }] : []),
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.03em' }}>Fees</h1>
          <p style={{ fontSize: 14, color: '#64748b', margin: '2px 0 0' }}>{isStudent ? 'Your fee records' : 'Manage fee collection and payments'}</p>
        </div>
        {isAdmin && <Button icon={HiOutlinePlus} onClick={() => setCreateOpen(true)}>Add Fee</Button>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
        {[['Total Fees', formatCurrency(totalAmount), '#4f46e5'], ['Collected', formatCurrency(totalPaid), '#10b981'], ['Pending', formatCurrency(totalPending), '#ef4444'], ['Records', data.length, '#7c3aed']].map(([l, v, c]) => (
          <div key={l} style={{ background: '#fff', borderRadius: 12, padding: 20, border: '1px solid #e2e8f0' }}>
            <p style={{ fontSize: 12, color: '#64748b', margin: 0, fontWeight: 600, textTransform: 'uppercase' }}>{l}</p>
            <p style={{ fontSize: 24, fontWeight: 800, color: c, margin: '4px 0 0' }}>{v}</p>
          </div>
        ))}
      </div>

      {!isStudent && (
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ width: 280 }}><SearchBar value={search} onChange={setSearch} placeholder="Search by student..." /></div>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 14, background: '#fff' }}>
            <option value="">All Status</option>
            <option value="paid">Paid</option>
            <option value="partial">Partial</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      )}

      <DataTable columns={columns} data={filteredData} isLoading={loading} />

      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="Add Fee Record" size="md">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <FormField label="Student" name="studentId" type="select" value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} options={students.map(s => ({ value: s.id, label: `${s.name} (${s.rollNumber})` }))} placeholder="Select student" required />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <FormField label="Fee Type" name="type" type="select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} options={[{ value: 'Tuition Fee', label: 'Tuition Fee' }, { value: 'Lab Fee', label: 'Lab Fee' }, { value: 'Library Fee', label: 'Library Fee' }, { value: 'Transport Fee', label: 'Transport Fee' }, { value: 'Exam Fee', label: 'Exam Fee' }]} />
            <FormField label="Term" name="term" type="select" value={form.term} onChange={(e) => setForm({ ...form, term: e.target.value })} options={[{ value: 'Term 1', label: 'Term 1' }, { value: 'Term 2', label: 'Term 2' }, { value: 'Term 3', label: 'Term 3' }]} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <FormField label="Amount (₹)" name="amount" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="25000" required />
            <FormField label="Due Date" name="dueDate" type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
            <Button variant="secondary" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button onClick={handleCreate} isLoading={saving}>Create</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={!!paymentOpen} onClose={() => setPaymentOpen(null)} title="Record Payment" size="sm">
        {paymentOpen && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: '#f8fafc', borderRadius: 10, padding: 16 }}>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>{paymentOpen.studentName}</p>
              <p style={{ margin: '4px 0 0', fontSize: 13, color: '#64748b' }}>{paymentOpen.type} • Balance: <span style={{ color: '#ef4444', fontWeight: 700 }}>{formatCurrency(paymentOpen.balance)}</span></p>
            </div>
            <FormField label="Payment Amount (₹)" name="payAmount" type="number" value={payAmount} onChange={(e) => setPayAmount(e.target.value)} placeholder="Enter amount" required />
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
              <Button variant="secondary" onClick={() => setPaymentOpen(null)}>Cancel</Button>
              <Button onClick={handlePayment} isLoading={saving}>Record Payment</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
