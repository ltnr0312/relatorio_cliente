import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { ResetPasswordForm } from '../components/ResetPasswordForm';

export function ResetPasswordPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Create new password"
        description="Set a new password to recover your account."
      />
      <ResetPasswordForm />
      <p className="text-center text-sm text-muted-foreground">
        <Link to="/login" className="text-primary hover:underline">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
