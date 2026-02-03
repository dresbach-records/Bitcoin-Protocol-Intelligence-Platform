import { PageHeader } from '@/components/dashboard/page-header';

export default function EconomicIntelligencePage() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <PageHeader
        title="Economic Intelligence"
        subtitle="Analyze UTXO efficiency, model fee pressure, and simulate costs."
      />
      <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
        <p className="text-muted-foreground">
          Economic intelligence components will be displayed here.
        </p>
      </div>
    </div>
  );
}
