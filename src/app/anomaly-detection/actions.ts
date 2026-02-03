'use server';

import { setupAnomalyDetection } from '@/ai/flows/anomaly-detection-setup';
import { summarizeAttackVectors } from '@/ai/flows/summarize-attack-vectors';
import { z } from 'zod';

const formSchema = z.object({
  prompt: z.string().min(10, 'Please enter a more detailed prompt.'),
});

export type FormState = {
  status: 'idle' | 'loading' | 'success' | 'error';
  message: string;
  config?: string;
  anomalies?: string;
  summary?: string;
};

export async function detectAnomalies(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    prompt: formData.get('prompt'),
  });

  if (!validatedFields.success) {
    return {
      status: 'error',
      message: validatedFields.error.errors[0].message,
    };
  }
  
  const prompt = validatedFields.data.prompt;

  try {
    const { anomalyDetectionConfiguration } = await setupAnomalyDetection({
      naturalLanguagePrompt: prompt,
    });
    
    // In a real application, this configuration would be used to run a detection job.
    // Here, we simulate finding some anomalies related to the prompt.
    const simulatedAnomalies = `Based on the prompt "${prompt}", we simulated a scan and detected the following:
1. Unusually high number of transactions with low fees being confirmed rapidly.
2. A spike in non-standard transaction scripts originating from a small set of IP addresses.
3. A coordinated pattern of small UTXO consolidation followed by a large transaction to a newly created address.`;

    const { summary } = await summarizeAttackVectors({
      anomalies: simulatedAnomalies,
    });

    return {
      status: 'success',
      message: 'Analysis complete.',
      config: anomalyDetectionConfiguration,
      anomalies: simulatedAnomalies,
      summary: summary.summary,
    };
  } catch (error) {
    console.error(error);
    return {
      status: 'error',
      message: 'An error occurred during AI analysis. Please try again.',
    };
  }
}
