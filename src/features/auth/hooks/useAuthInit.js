import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrentUser } from '../slices/authSlice';
import { getToken } from '@utils/token';

export function useAuthInit() {
  const dispatch = useDispatch();
  const { isInitializing } = useSelector((state) => state.auth);

  useEffect(() => {
    const token = getToken();
    if (token) {
      dispatch(fetchCurrentUser());
    } else {
      // No token — skip initialization
      dispatch({ type: 'auth/fetchMe/rejected' });
    }
  }, [dispatch]);

  return { isInitializing };
}
