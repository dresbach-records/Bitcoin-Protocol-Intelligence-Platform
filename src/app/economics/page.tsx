import { UtxoChart } from '@/components/economics/utxo-chart';
import { FeeChart } from '@/components/economics/fee-chart';
import { AuthGuard } from '@/components/auth/auth-guard';
import { AppLayout } from '@/components/layout/app-layout';

export default function EconomicsPage() {
  return (
    <AuthGuard>
      <AppLayout>
        <div className="space-y-8">
          <UtxoChart />
          <FeeChart />
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
