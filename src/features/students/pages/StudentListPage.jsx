import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useStudents } from '../hooks/useStudents';
import { deleteStudent } from '../slices/studentSlice';
import { DataTable } from '@components/common/DataTable/DataTable';
import { SearchBar } from '@components/common/SearchBar/SearchBar';
import { Button } from '@components/common/Button/Button';
import { StatusBadge } from '@components/common/StatusBadge/StatusBadge';
import { Avatar } from '@components/common/Avatar/Avatar';
import { ConfirmDialog } from '@components/common/ConfirmDialog/ConfirmDialog';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineEye } from 'react-icons/hi';
import styles from './StudentPages.module.css';

export default function StudentListPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const isAdmin = user?.role === 'admin';
  const basePath = isAdmin ? '/admin' : '/teacher';
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { students, pagination, isLoading, handlePageChange, refresh } = useStudents(search);

  const handleDelete = useCallback(async () => {
    if (!deleteId) return;
    setIsDeleting(true);
    await dispatch(deleteStudent(deleteId));
    setDeleteId(null);
    setIsDeleting(false);
    refresh();
  }, [deleteId, dispatch, refresh]);

  const columns = [
    { key: 'name', label: 'Student', render: (_, row) => (
      <div className={styles.nameCell}>
        <Avatar name={row.firstName ? `${row.firstName} ${row.lastName}` : row.name} size="sm" />
        <div><span className={styles.studentName}>{row.firstName ? `${row.firstName} ${row.lastName}` : row.name}</span><span className={styles.studentEmail}>{row.email}</span></div>
      </div>
    )},
    { key: 'rollNumber', label: 'Roll No' },
    { key: 'className', label: 'Class' },
    { key: 'gender', label: 'Gender', render: (val) => val ? val.charAt(0).toUpperCase() + val.slice(1) : '\u2014' },
    { key: 'status', label: 'Status', render: (val) => <StatusBadge status={val || 'active'} /> },
    { key: 'actions', label: 'Actions', width: '140px', render: (_, row) => (
      <div className={styles.actionsCell}>
        <button className={styles.actionBtn} onClick={(e) => { e.stopPropagation(); navigate(`${basePath}/students/${row.id}`); }} title="View"><HiOutlineEye /></button>
        {isAdmin && <>
          <button className={styles.actionBtn} onClick={(e) => { e.stopPropagation(); navigate(`${basePath}/students/${row.id}/edit`); }} title="Edit"><HiOutlinePencil /></button>
          <button className={styles.actionBtnDanger} onClick={(e) => { e.stopPropagation(); setDeleteId(row.id); }} title="Delete"><HiOutlineTrash /></button>
        </>}
      </div>
    )},
  ];

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Students</h1>
          <p className={styles.pageSubtitle}>Manage all students</p>
        </div>
        {isAdmin && <Button icon={HiOutlinePlus} onClick={() => navigate(`${basePath}/students/create`)}>Add Student</Button>}
      </div>
      <div className={styles.toolbar}><SearchBar value={search} onChange={setSearch} placeholder="Search students..." /></div>
      <DataTable
        columns={columns}
        data={students}
        isLoading={isLoading}
        currentPage={pagination.page}
        totalPages={Math.ceil(pagination.total / pagination.limit)}
        onPageChange={handlePageChange}
        onRowClick={(row) => navigate(`${basePath}/students/${row.id}`)}
      />
      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Student" message="Are you sure you want to delete this student? This action cannot be undone." confirmText="Delete" isLoading={isDeleting} />
    </div>
  );
}
