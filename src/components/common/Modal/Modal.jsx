import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { HiX } from 'react-icons/hi';
import styles from './Modal.module.css';
import { cn } from '@utils/cn';

export function Modal({ isOpen, onClose, title, children, size = 'md', className }) {
  useEffect(() => { if (isOpen) document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = ''; }; }, [isOpen]);
  useEffect(() => { const h = (e) => e.key === 'Escape' && onClose?.(); document.addEventListener('keydown', h); return () => document.removeEventListener('keydown', h); }, [onClose]);
  if (!isOpen) return null;
  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={cn(styles.modal, styles[size], className)} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button className={styles.closeBtn} onClick={onClose}><HiX /></button>
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </div>,
    document.body
  );
}
