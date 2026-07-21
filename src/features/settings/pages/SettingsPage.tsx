import { PageHeader } from '@/components/PageHeader';

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your organization settings." />
      {/* TODO: Sprint 4 - Implement settings */}
      <div className="rounded-lg border border-border bg-card p-8 text-center text-muted-foreground">
        Settings will be implemented in Sprint 4.
      </div>
    </div>
  );
}
