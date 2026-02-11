import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import styles from './Pagination.module.css';
import { cn } from '@utils/cn';

export function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const getPages = () => { const pages = []; for (let i = Math.max(1, currentPage - 2); i <= Math.min(totalPages, currentPage + 2); i++) pages.push(i); return pages; };
  return (
    <div className={styles.container}>
      <button className={styles.navBtn} onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}><HiChevronLeft /></button>
      {getPages().map((page) => (
        <button key={page} className={cn(styles.pageBtn, page === currentPage && styles.active)} onClick={() => onPageChange(page)}>{page}</button>
      ))}
      <button className={styles.navBtn} onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}><HiChevronRight /></button>
    </div>
  );
}
