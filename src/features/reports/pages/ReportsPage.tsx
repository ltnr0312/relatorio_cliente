import { PageHeader } from '@/components/PageHeader';

export function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Reports" description="View and generate campaign reports." />
      {/* TODO: Sprint 11 - Implement reports */}
      <div className="rounded-lg border border-border bg-card p-8 text-center text-muted-foreground">
        Reports will be implemented in Sprint 11.
      </div>
    </div>
  );
}
