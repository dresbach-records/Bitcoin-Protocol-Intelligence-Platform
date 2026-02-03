'use server';

/**
 * @fileOverview This file defines a Genkit flow for setting up anomaly detection for Bitcoin network metrics using natural language.
 *
 * - setupAnomalyDetection - A function that sets up anomaly detection based on a natural language prompt.
 * - AnomalyDetectionInput - The input type for the setupAnomalyDetection function.
 * - AnomalyDetectionOutput - The return type for the setupAnomalyDetection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnomalyDetectionInputSchema = z.object({
  naturalLanguagePrompt: z
    .string()
    .describe(
      'A natural language prompt describing the specific Bitcoin network metrics to monitor for anomalies and the type of anomalies to detect.'
    ),
});
export type AnomalyDetectionInput = z.infer<typeof AnomalyDetectionInputSchema>;

const AnomalyDetectionOutputSchema = z.object({
  anomalyDetectionConfiguration: z.string().describe('The JSON configuration for the anomaly detection system based on the natural language prompt.'),
});
export type AnomalyDetectionOutput = z.infer<typeof AnomalyDetectionOutputSchema>;

export async function setupAnomalyDetection(input: AnomalyDetectionInput): Promise<AnomalyDetectionOutput> {
  return anomalyDetectionSetupFlow(input);
}

const anomalyDetectionSetupPrompt = ai.definePrompt({
  name: 'anomalyDetectionSetupPrompt',
  input: {schema: AnomalyDetectionInputSchema},
  output: {schema: AnomalyDetectionOutputSchema},
  prompt: `You are an expert in configuring anomaly detection systems for Bitcoin network metrics.
  Based on the provided natural language prompt, generate a JSON configuration for the anomaly detection system.

  The configuration should specify the metrics to monitor, the type of anomalies to detect, and any relevant thresholds or parameters.

  Natural Language Prompt: {{{naturalLanguagePrompt}}}

  Return ONLY valid JSON. No additional text or explanations.
  `,
});

const anomalyDetectionSetupFlow = ai.defineFlow(
  {
    name: 'anomalyDetectionSetupFlow',
    inputSchema: AnomalyDetectionInputSchema,
    outputSchema: AnomalyDetectionOutputSchema,
  },
  async input => {
    const {output} = await anomalyDetectionSetupPrompt(input);
    return output!;
  }
);
