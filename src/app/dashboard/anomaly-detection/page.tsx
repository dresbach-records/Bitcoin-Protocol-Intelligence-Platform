'use client';

import { useState } from 'react';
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
import { Anomaly, anomalies as initialAnomalies } from '@/lib/data';
import { CheckCircle } from 'lucide-react';


const severityVariant = {
    High: 'destructive',
    Medium: 'secondary',
    Low: 'outline',
} as const;

const AnomalyCard = ({ anomaly, onDismiss }: { anomaly: Anomaly; onDismiss: (id: string) => void }) => (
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
            <Button variant="ghost" onClick={() => onDismiss(anomaly.id)}>Dismiss</Button>
            <Button>Investigate</Button>
        </CardFooter>
    </Card>
);


export default function AnomalyDetectionPage() {
  const [anomalies, setAnomalies] = useState<Anomaly[]>(initialAnomalies);

  const handleDismiss = (id: string) => {
    setAnomalies((prevAnomalies) => prevAnomalies.filter((a) => a.id !== id));
  };

  return (
    <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
      <PageHeader
        title="Anomaly Detection"
        subtitle="Monitor for unusual protocol behavior and potential network incidents."
      />
      {anomalies.length > 0 ? (
        <div className="space-y-6">
          {anomalies.map((anomaly) => (
              <AnomalyCard key={anomaly.id} anomaly={anomaly} onDismiss={handleDismiss} />
          ))}
        </div>
      ) : (
        <Card className="flex h-64 items-center justify-center">
          <div className="text-center">
              <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
              <h3 className="mt-4 text-lg font-medium">All Clear</h3>
              <p className="mt-1 text-sm text-muted-foreground">No active anomalies detected.</p>
          </div>
        </Card>
      )}
    </div>
  );
}
