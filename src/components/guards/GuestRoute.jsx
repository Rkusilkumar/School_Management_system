import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ROLE_HOME_PATHS } from '@constants/roles';

export function GuestRoute({ children }) {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  if (isAuthenticated && user) return <Navigate to={ROLE_HOME_PATHS[user.role] || '/'} replace />;
  return children;
}
