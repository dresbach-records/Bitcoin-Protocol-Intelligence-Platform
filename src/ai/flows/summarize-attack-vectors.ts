'use server';
/**
 * @fileOverview Summarizes potential attack vectors based on identified anomalies.
 *
 * - summarizeAttackVectors - A function that summarizes attack vectors.
 * - SummarizeAttackVectorsInput - The input type for the summarizeAttackVectors function.
 * - SummarizeAttackVectorsOutput - The return type for the summarizeAttackVectors function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAttackVectorsInputSchema = z.object({
  anomalies: z.string().describe('A description of the anomalies detected in the Bitcoin network.'),
});
export type SummarizeAttackVectorsInput = z.infer<typeof SummarizeAttackVectorsInputSchema>;

const SummarizeAttackVectorsOutputSchema = z.object({
  summary: z.string().describe('A summary of the potential attack vectors.'),
});
export type SummarizeAttackVectorsOutput = z.infer<typeof SummarizeAttackVectorsOutputSchema>;

export async function summarizeAttackVectors(input: SummarizeAttackVectorsInput): Promise<SummarizeAttackVectorsOutput> {
  return summarizeAttackVectorsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeAttackVectorsPrompt',
  input: {schema: SummarizeAttackVectorsInputSchema},
  output: {schema: SummarizeAttackVectorsOutputSchema},
  prompt: `You are a security expert analyzing Bitcoin network anomalies to identify potential attack vectors.

  Based on the following anomalies, provide a concise summary of the potential attack vectors. Focus on the most likely and impactful threats.

  Anomalies: {{{anomalies}}}
  `,
});

const summarizeAttackVectorsFlow = ai.defineFlow(
  {
    name: 'summarizeAttackVectorsFlow',
    inputSchema: SummarizeAttackVectorsInputSchema,
    outputSchema: SummarizeAttackVectorsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
