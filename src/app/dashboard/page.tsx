import { PageHeader } from '@/components/dashboard/page-header';
import { StatCard } from '@/components/dashboard/stat-card';
import { metrics } from '@/lib/data';
import { EventsTable } from '@/components/dashboard/events-table';
import { MempoolChart } from '@/components/dashboard/mempool-chart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <PageHeader
        title="Protocol Health"
        subtitle="An interpreted overview of the Bitcoin network's real-time operational status."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <StatCard key={metric.title} metric={metric} />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
        <Card className="col-span-1 lg:col-span-4">
          <CardHeader>
            <CardTitle className="text-lg">
              Recent Network & Protocol Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <EventsTable />
          </CardContent>
        </Card>
        <div className="col-span-1 lg:col-span-3">
          <MempoolChart />
        </div>
      </div>
    </div>
  );
}
