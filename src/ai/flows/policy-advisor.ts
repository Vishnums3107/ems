// PolicyAdvisor flow
'use server';
/**
 * @fileOverview An AI-powered policy advisor for employees.
 *
 * - policyAdvisor - A function that allows employees to query leave/attendance policies using natural language.
 * - PolicyAdvisorInput - The input type for the policyAdvisor function.
 * - PolicyAdvisorOutput - The return type for the policyAdvisor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PolicyAdvisorInputSchema = z.object({
  query: z.string().describe('The natural language query about leave/attendance policies.'),
});
export type PolicyAdvisorInput = z.infer<typeof PolicyAdvisorInputSchema>;

const PolicyAdvisorOutputSchema = z.object({
  answer: z.string().describe('The easy-to-understand answer to the query.'),
});
export type PolicyAdvisorOutput = z.infer<typeof PolicyAdvisorOutputSchema>;

export async function policyAdvisor(input: PolicyAdvisorInput): Promise<PolicyAdvisorOutput> {
  return policyAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'policyAdvisorPrompt',
  input: {schema: PolicyAdvisorInputSchema},
  output: {schema: PolicyAdvisorOutputSchema},
  prompt: `You are an AI-powered policy advisor for employees. You are an expert on company policies, particularly those around leave and attendance.

  The company leave policy is as follows:
  * Employees accrue 1.25 days of PTO per month.
  * Employees can carry over a maximum of 5 days of PTO from one year to the next.
  * Employees must request leave at least 2 weeks in advance.
  * Unused vacation is not paid out upon separation of employment.

  The company attendance policy is as follows:
  * Employees are expected to be on time for all scheduled shifts and meetings.
  * Employees must notify their manager at least 1 hour in advance if they are going to be late or absent.
  * Employees who are more than 15 minutes late without notification may be subject to disciplinary action.
  * Three instances of unexcused lateness in a 30 day period is grounds for termination.

  Please answer the following query about leave/attendance policies in an easy-to-understand manner:

  Query: {{{query}}}`,
});

const policyAdvisorFlow = ai.defineFlow(
  {
    name: 'policyAdvisorFlow',
    inputSchema: PolicyAdvisorInputSchema,
    outputSchema: PolicyAdvisorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
