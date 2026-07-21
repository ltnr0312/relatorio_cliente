import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { ForgotPasswordForm } from '../components/ForgotPasswordForm';

export function ForgotPasswordPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Reset Password"
        description="Request a password reset link for your account."
      />
      <ForgotPasswordForm />
      <p className="text-center text-sm text-muted-foreground">
        Remembered your password?{' '}
        <Link to="/login" className="text-primary hover:underline">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
