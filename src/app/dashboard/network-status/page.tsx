import { PageHeader } from '@/components/dashboard/page-header';

export default function NetworkStatusPage() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <PageHeader
        title="Network Status"
        subtitle="Deep dive into block propagation, node connectivity, and fork monitoring."
      />
      <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
        <p className="text-muted-foreground">
          Network status components will be displayed here.
        </p>
      </div>
    </div>
  );
}
