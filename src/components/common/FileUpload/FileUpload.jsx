import { useRef, useState } from 'react';
import { HiUpload, HiX } from 'react-icons/hi';
import styles from './FileUpload.module.css';

export function FileUpload({ onFileSelect, accept = 'image/*', maxSize = 5242880, label = 'Upload File' }) {
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const handleChange = (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    if (selected.size > maxSize) { setError('File too large'); return; }
    setError(''); setFile(selected); onFileSelect?.(selected);
  };
  const handleRemove = () => { setFile(null); setError(''); inputRef.current.value = ''; onFileSelect?.(null); };

  return (
    <div className={styles.container}>
      {!file ? (
        <div className={styles.dropzone} onClick={() => inputRef.current?.click()}>
          <HiUpload className={styles.icon} /><p className={styles.text}>{label}</p><p className={styles.hint}>Click to browse</p>
        </div>
      ) : (
        <div className={styles.preview}>
          <span className={styles.fileName}>{file.name}</span>
          <button className={styles.removeBtn} onClick={handleRemove}><HiX /></button>
        </div>
      )}
      <input ref={inputRef} type="file" accept={accept} onChange={handleChange} hidden />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
