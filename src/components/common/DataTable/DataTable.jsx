import { LoadingScreen } from '@components/common/LoadingScreen/LoadingScreen';
import { EmptyState } from '@components/common/EmptyState/EmptyState';
import { Pagination } from '@components/common/Pagination/Pagination';
import styles from './DataTable.module.css';

export function DataTable({ columns, data, isLoading, emptyMessage, currentPage, totalPages, onPageChange, onRowClick }) {
  if (isLoading) return <LoadingScreen />;
  if (!data?.length) return <EmptyState description={emptyMessage || 'No records found.'} />;
  return (
    <div className={styles.wrapper}>
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead><tr>{columns.map((col) => <th key={col.key} className={styles.th} style={{ width: col.width }}>{col.label}</th>)}</tr></thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={row.id || idx} className={styles.tr} onClick={() => onRowClick?.(row)} style={{ cursor: onRowClick ? 'pointer' : 'default' }}>
                {columns.map((col) => <td key={col.key} className={styles.td}>{col.render ? col.render(row[col.key], row) : row[col.key] ?? '\u2014'}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={onPageChange} />}
    </div>
  );
}
