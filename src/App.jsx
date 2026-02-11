import { Suspense } from 'react';
import { ErrorBoundary } from '@components/feedback/ErrorBoundary/ErrorBoundary';
import { LoadingScreen } from '@components/common/LoadingScreen/LoadingScreen';
import AppRoutes from './routes';
import { useAuthInit } from '@features/auth/hooks/useAuthInit';

export default function App() {
  const { isInitializing } = useAuthInit();

  if (isInitializing) return <LoadingScreen fullScreen text="Loading..." />;

  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingScreen fullScreen />}>
        <AppRoutes />
      </Suspense>
    </ErrorBoundary>
  );
}
