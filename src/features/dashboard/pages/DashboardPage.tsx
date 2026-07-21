import { PageHeader } from '@/components/PageHeader';

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" description="Overview of your advertising performance." />
      {/* TODO: Sprint 9 - Implement dashboard */}
      <div className="rounded-lg border border-border bg-card p-8 text-center text-muted-foreground">
        Dashboard will be implemented in Sprint 9.
      </div>
    </div>
  );
}
