import { AnomalyForm } from '@/components/anomaly-detection/anomaly-form';
import { AuthGuard } from '@/components/auth/auth-guard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AnomalyDetectionPage() {
  return (
    <AuthGuard>
      <div className="mx-auto max-w-4xl space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>AI-Powered Anomaly Detection</CardTitle>
            <CardDescription>
              Use natural language to configure anomaly detection for Bitcoin network metrics. 
              Describe what you want to monitor, and our AI will generate the configuration and analyze potential threats.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AnomalyForm />
          </CardContent>
        </Card>
      </div>
    </AuthGuard>
  );
}
