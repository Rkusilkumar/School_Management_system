import { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchStudents, setPage } from '../slices/studentSlice';
import { useDebounce } from '@hooks/useDebounce';

export function useStudents(search = '') {
  const dispatch = useDispatch();
  const { list, pagination, isLoading } = useSelector((state) => state.students);
  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    dispatch(fetchStudents({ page: pagination.page, limit: pagination.limit, search: debouncedSearch }));
  }, [dispatch, pagination.page, pagination.limit, debouncedSearch]);

  const handlePageChange = useCallback((page) => dispatch(setPage(page)), [dispatch]);
  const refresh = useCallback(() => dispatch(fetchStudents({ page: pagination.page, limit: pagination.limit, search: debouncedSearch })), [dispatch, pagination, debouncedSearch]);

  return { students: list, pagination, isLoading, handlePageChange, refresh };
}
