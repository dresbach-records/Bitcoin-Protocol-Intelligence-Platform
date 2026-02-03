import { PageHeader } from '@/components/dashboard/page-header';

export default function RulesValidationPage() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <PageHeader
        title="Protocol Rules & Validation"
        subtitle="Browse consensus rules and validate block/transaction compliance."
      />
      <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
        <p className="text-muted-foreground">
          Rules and validation components will be displayed here.
        </p>
      </div>
    </div>
  );
}
