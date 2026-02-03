'use server';
/**
 * @fileOverview A Bitcoin block/transaction validation AI agent.
 *
 * - validateBtcData - A function that handles the validation process.
 * - BtcValidationInput - The input type for the validateBtcData function.
 * - BtcValidationOutput - The return type for the validateBtcData function.
 */

import { ai } from '@/ai/genkit';
import { consensusRulesData } from '@/lib/data';
import { z } from 'genkit';

const BtcValidationInputSchema = z.object({
  validationId: z
    .string()
    .optional()
    .describe('A block hash or transaction ID to validate.'),
  rawData: z
    .string()
    .optional()
    .describe(
      'Raw hexadecimal data for a block or transaction to validate.'
    ),
});
export type BtcValidationInput = z.infer<typeof BtcValidationInputSchema>;

const ValidationCheckSchema = z.object({
  rule: z.string().describe('The name of the consensus rule being checked.'),
  passed: z.boolean().describe('Whether the validation for this rule passed.'),
  details: z
    .string()
    .describe('Specific details about the check, e.g., measured value.'),
});

const BtcValidationOutputSchema = z.object({
  status: z
    .enum(['valid', 'invalid'])
    .describe(
      "The overall validation status. 'valid' if all checks pass, 'invalid' otherwise."
    ),
  summary: z.string().describe('A concise summary of the validation outcome.'),
  checks: z
    .array(ValidationCheckSchema)
    .describe('A list of specific rule checks that were performed.'),
});
export type BtcValidationOutput = z.infer<typeof BtcValidationOutputSchema>;

export async function validateBtcData(
  input: BtcValidationInput
): Promise<BtcValidationOutput> {
  return validateBtcFlow(input);
}

const stringifiedRules = JSON.stringify(consensusRulesData, null, 2);

const prompt = ai.definePrompt({
  name: 'validateBtcPrompt',
  input: { schema: BtcValidationInputSchema },
  output: { schema: BtcValidationOutputSchema },
  prompt: `You are a Bitcoin Protocol Validation Engine. Your task is to analyze the provided input (either a transaction/block ID or raw hex data) and determine if it complies with Bitcoin consensus rules.

You must act as a deterministic machine. Given the input, produce a validation report.

Here are the categories of consensus rules to validate against:
${stringifiedRules}

Input to validate:
{{#if validationId}}
ID: {{{validationId}}}
{{/if}}
{{#if rawData}}
Raw Hex: {{{rawData}}}
{{/if}}

Based on the input, perform a simulated validation. For the provided ID or data, invent plausible details for the checks.
- If the input looks like a valid hash or plausible hex data, produce a 'valid' result most of the time.
- If the input is gibberish (e.g., "hello world"), or looks intentionally invalid, you MUST produce an 'invalid' result and clearly state which rule failed and why.
- Your response must be in the specified JSON format.
- Perform at least 3-4 checks from the provided rule list.
- Ensure the 'summary' field reflects the overall outcome.
- Ensure the 'status' field is 'valid' only if all 'passed' flags in the 'checks' array are true.
`,
});

const validateBtcFlow = ai.defineFlow(
  {
    name: 'validateBtcFlow',
    inputSchema: BtcValidationInputSchema,
    outputSchema: BtcValidationOutputSchema,
  },
  async (input) => {
    if (!input.validationId && !input.rawData) {
      return {
        status: 'invalid',
        summary: 'No input provided for validation.',
        checks: [
          {
            rule: 'Input',
            passed: false,
            details:
              'Validation requires a transaction/block ID or raw data.',
          },
        ],
      };
    }

    const { output } = await prompt(input);
    return output!;
  }
);
