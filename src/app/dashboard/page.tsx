import { StatsGrid } from '@/components/dashboard/stats-grid';
import { ProtocolEvents } from '@/components/dashboard/transaction-history';
import { MempoolChart } from '@/components/dashboard/mempool-chart';
import { AuthGuard } from '@/components/auth/auth-guard';
import { AppLayout } from '@/components/layout/app-layout';

export default function DashboardPage() {
  return (
    <AuthGuard>
      <AppLayout>
        <div className="space-y-8">
          <StatsGrid />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <MempoolChart />
            </div>
            <div className="lg:col-span-1">
              <ProtocolEvents />
            </div>
          </div>
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
