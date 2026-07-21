import { PageHeader } from '@/components/PageHeader';
import { Navigate } from 'react-router-dom';
import { LoadingState } from '@/components/LoadingState';
import { LoginForm } from '../components/LoginForm';
import { useAuthSession } from '../hooks/useAuthSession';

export function LoginPage() {
  const { isAuthenticated, isLoading } = useAuthSession();

  if (isLoading) {
    return <LoadingState lines={3} />;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Sign In" description="Sign in to your Meta Analytics account." />
      <LoginForm />
    </div>
  );
}
