'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { detectAnomalies, type FormState } from '@/app/anomaly-detection/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Bot, AlertCircle, ScanSearch, ShieldAlert } from 'lucide-react';

const initialState: FormState = {
  status: 'idle',
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? 'Analyzing...' : <><ScanSearch className="mr-2" /> Run Analysis</>}
    </Button>
  );
}

export function AnomalyForm() {
  const [state, formAction] = useFormState(detectAnomalies, initialState);

  return (
    <div className="space-y-6">
      <form action={formAction} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="prompt">Detection Prompt</Label>
          <Textarea
            id="prompt"
            name="prompt"
            placeholder="e.g., 'Monitor for unusually large blocks and rapid fee increases over the last 24 hours.'"
            required
            rows={3}
          />
        </div>
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>

      {state.status === 'error' && (
        <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}

      {state.status === 'success' && (
        <div className="space-y-6 rounded-lg border bg-muted/30 p-4">
          <div className="space-y-4">
            <h3 className="font-headline text-lg font-semibold flex items-center"><Bot className="mr-2 text-primary" />AI Analysis Results</h3>
            <div className="space-y-4">
                <Alert>
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>Generated Configuration</AlertTitle>
                    <AlertDescription>
                        <pre className="mt-2 w-full whitespace-pre-wrap rounded-md bg-background/50 p-4 text-xs font-code text-foreground">
                        <code>{JSON.stringify(JSON.parse(state.config || '{}'), null, 2)}</code>
                        </pre>
                    </AlertDescription>
                </Alert>

                <Alert>
                    <ScanSearch className="h-4 w-4" />
                    <AlertTitle>Simulated Anomalies Detected</AlertTitle>
                    <AlertDescription>
                        <p className="mt-2 text-sm leading-relaxed">{state.anomalies}</p>
                    </AlertDescription>
                </Alert>
                
                <Alert variant="destructive">
                    <ShieldAlert className="h-4 w-4" />
                    <AlertTitle>Potential Attack Vector Summary</AlertTitle>
                    <AlertDescription>
                        <p className="mt-2 text-sm leading-relaxed">{state.summary}</p>
                    </AlertDescription>
                </Alert>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
