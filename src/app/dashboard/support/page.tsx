import { PageHeader } from '@/components/dashboard/page-header';

export default function SupportPage() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <PageHeader
        title="Support"
        subtitle="Get help and access documentation."
      />
      <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
        <p className="text-muted-foreground">
          Support components will be displayed here.
        </p>
      </div>
    </div>
  );
}
