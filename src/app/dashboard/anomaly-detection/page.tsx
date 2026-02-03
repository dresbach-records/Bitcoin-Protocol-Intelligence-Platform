
import { PageHeader } from '@/components/dashboard/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertCircle, Clock, BarChart } from 'lucide-react';

const anomalies = [
  {
    id: 'anomaly-1',
    title: 'Anomalous Transaction Volume Spike',
    description: 'Transaction volume increased by 350% in a 10-minute window, deviating significantly from the 7-day moving average. Potentially indicates a stress test or coordinated action.',
    timestamp: '2024-07-27 14:35 UTC',
    severity: 'High',
    icon: BarChart,
  },
  {
    id: 'anomaly-2',
    title: 'Unusual Block Interval Variance',
    description: 'A sequence of 5 blocks was mined with an average interval of less than 2 minutes, followed by a 25-minute gap. This could suggest miner connectivity issues or hashrate fluctuations.',
    timestamp: '2024-07-27 11:12 UTC',
    severity: 'Medium',
    icon: Clock,
  },
  {
    id: 'anomaly-3',
    title: 'High-Fee Replace-by-Fee (RBF) Storm',
    description: 'Detected over 500 RBF replacements in a single block with an average fee bump of over 200%. This pattern is unusual and could be an attempt to front-run specific transactions.',
    timestamp: '2024-07-26 23:01 UTC',
    severity: 'Medium',
    icon: AlertCircle,
  },
  {
    id: 'anomaly-4',
    title: 'Non-Standard SegWit Version Signal',
    description: 'A small number of nodes (0.1%) are signaling for a non-existent SegWit version (v2). This is likely misconfiguration but is being monitored for coordinated behavior.',
    timestamp: '2024-07-26 18:45 UTC',
    severity: 'Low',
    icon: AlertCircle,
  },
];

const severityVariant = {
    High: 'destructive',
    Medium: 'secondary',
    Low: 'outline',
} as const;

const AnomalyCard = ({ anomaly }: { anomaly: (typeof anomalies)[0] }) => (
    <Card>
        <CardHeader className="flex flex-row items-start gap-4 space-y-0">
            <div className="flex-shrink-0">
                <anomaly.icon className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="flex-1">
                <CardTitle>{anomaly.title}</CardTitle>
                <CardDescription className="mt-1 text-xs text-muted-foreground">
                    Detected: {anomaly.timestamp}
                </CardDescription>
            </div>
             <Badge variant={severityVariant[anomaly.severity]}>{anomaly.severity}</Badge>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-foreground/90">{anomaly.description}</p>
        </CardContent>
        <CardFooter className="justify-end gap-2">
            <Button variant="ghost">Dismiss</Button>
            <Button>Investigate</Button>
        </CardFooter>
    </Card>
);


export default function AnomalyDetectionPage() {
  return (
    <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
      <PageHeader
        title="Anomaly Detection"
        subtitle="Monitor for unusual protocol behavior and potential network incidents."
      />
      <div className="space-y-6">
        {anomalies.map((anomaly) => (
            <AnomalyCard key={anomaly.id} anomaly={anomaly} />
        ))}
      </div>
    </div>
  );
}
