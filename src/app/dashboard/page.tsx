import { StatsGrid } from '@/components/dashboard/stats-grid';
import { TransactionHistory } from '@/components/dashboard/transaction-history';
import { MempoolChart } from '@/components/dashboard/mempool-chart';
import { Separator } from '@/components/ui/separator';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <StatsGrid />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MempoolChart />
        </div>
        <div className="lg:col-span-1">
          <TransactionHistory />
        </div>
      </div>
    </div>
  );
}
