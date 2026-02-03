import { PageHeader } from '@/components/dashboard/page-header';

export default function AnomalyDetectionPage() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <PageHeader
        title="Anomaly Detection"
        subtitle="Monitor for unusual protocol behavior and potential network incidents."
      />
      <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
        <p className="text-muted-foreground">
          Anomaly detection components will be displayed here.
        </p>
      </div>
    </div>
  );
}
