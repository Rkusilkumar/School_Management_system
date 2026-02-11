import { useNavigate } from 'react-router-dom';
import { Button } from '@components/common/Button/Button';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#f8fafc', textAlign: 'center', padding: 24 }}>
      <h1 style={{ fontSize: 80, fontWeight: 900, color: '#e2e8f0', margin: 0 }}>404</h1>
      <h2 style={{ fontSize: 24, fontWeight: 700, color: '#0f172a', margin: '12px 0 8px' }}>Page Not Found</h2>
      <p style={{ fontSize: 15, color: '#64748b', margin: '0 0 24px' }}>The page you're looking for doesn't exist.</p>
      <Button onClick={() => navigate('/')}>Go Home</Button>
    </div>
  );
}
