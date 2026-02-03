import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { MetricCard } from '@/lib/data';

export function StatCard({ metric }: { metric: MetricCard }) {
  const statusColor = {
    Normal: 'text-foreground',
    Warning: 'text-yellow-500', // Exception for universal warning color
    Critical: 'text-destructive',
  };

  const changeColor = {
    increase: 'text-destructive',
    decrease: 'text-green-500', // Exception for universal "good" color
    stable: 'text-muted-foreground',
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {metric.title}
        </CardTitle>
        <metric.icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className={cn('text-2xl font-bold', statusColor[metric.status])}>
          {metric.value}
        </div>
        <p className={cn('text-xs', changeColor[metric.changeType])}>
          {metric.change}
        </p>
      </CardContent>
    </Card>
  );
}
