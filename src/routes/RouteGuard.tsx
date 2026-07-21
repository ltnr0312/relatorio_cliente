import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { LoadingState } from '@/components/LoadingState';
import { useAuthSession } from '@/features/auth/hooks/useAuthSession';
import { canAccessRoute } from '@/features/auth/types/access';

interface RouteGuardProps {
  children: ReactNode;
}

export function RouteGuard({ children }: RouteGuardProps) {
  const { isAuthenticated, isLoading, user } = useAuthSession();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="p-6">
        <LoadingState lines={3} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!canAccessRoute(location.pathname, user)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}
