'use server';
/**
 * @fileOverview Analyzes contact form submissions for spam patterns.
 *
 * - analyzeContactFormForSpam - Analyzes the contact form submission.
 * - AnalyzeContactFormInput - The input type for the analyzeContactFormForSpam function.
 * - AnalyzeContactFormOutput - The return type for the analyzeContactFormForSpam function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeContactFormInputSchema = z.object({
  name: z.string().describe('The name of the person submitting the form.'),
  email: z.string().email().describe('The email address of the person submitting the form.'),
  message: z.string().describe('The message content from the contact form.'),
});
export type AnalyzeContactFormInput = z.infer<typeof AnalyzeContactFormInputSchema>;

const AnalyzeContactFormOutputSchema = z.object({
  isSpam: z.boolean().describe('Whether the submission is likely spam.'),
  reason: z.string().optional().describe('The reason why the submission is considered spam.'),
  requiresCaptcha: z.boolean().describe('Whether the submission requires captcha verification.'),
});
export type AnalyzeContactFormOutput = z.infer<typeof AnalyzeContactFormOutputSchema>;

export async function analyzeContactFormForSpam(input: AnalyzeContactFormInput): Promise<AnalyzeContactFormOutput> {
  return analyzeContactFormFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeContactFormPrompt',
  input: {schema: AnalyzeContactFormInputSchema},
  output: {schema: AnalyzeContactFormOutputSchema},
  prompt: `You are an expert spam detector. Analyze the following contact form submission to determine if it is spam.\n\nName: {{{name}}}\nEmail: {{{email}}}\nMessage: {{{message}}}\n\nDetermine if the submission is spam based on common spam patterns such as:\n- Generic or irrelevant content\n- Suspicious links or URLs\n- Excessive use of promotional language\n- Unusual email addresses or names\n\nSet the isSpam field to true if the submission is likely spam, and provide a reason in the reason field. If the submission seems suspicious but not definitively spam, set requiresCaptcha to true. Otherwise, set isSpam to false and requiresCaptcha to false.\n\nEnsure that the output is a valid JSON object.`,
});

const analyzeContactFormFlow = ai.defineFlow(
  {
    name: 'analyzeContactFormFlow',
    inputSchema: AnalyzeContactFormInputSchema,
    outputSchema: AnalyzeContactFormOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
