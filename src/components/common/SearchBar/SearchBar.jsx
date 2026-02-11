import { HiSearch, HiX } from 'react-icons/hi';
import styles from './SearchBar.module.css';

export function SearchBar({ value, onChange, placeholder = 'Search...', onClear }) {
  return (
    <div className={styles.wrapper}>
      <HiSearch className={styles.icon} />
      <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={styles.input} />
      {value && <button className={styles.clearBtn} onClick={() => { onChange(''); onClear?.(); }}><HiX /></button>}
    </div>
  );
}
