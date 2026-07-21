import { PageHeader } from '@/components/PageHeader';

export function ClientsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Clients" description="Manage your agency clients." />
      {/* TODO: Sprint 5 - Implement clients */}
      <div className="rounded-lg border border-border bg-card p-8 text-center text-muted-foreground">
        Clients will be implemented in Sprint 5.
      </div>
    </div>
  );
}
