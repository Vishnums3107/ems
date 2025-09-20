'use server';

import { policyAdvisor, type PolicyAdvisorInput } from '@/ai/flows/policy-advisor';

export async function getPolicyAdvice(input: PolicyAdvisorInput): Promise<{ answer: string } | { error: string }> {
  try {
    const result = await policyAdvisor(input);
    if (!result || !result.answer) {
      return { error: 'Failed to get a response from the policy advisor.' };
    }
    return result;
  } catch (error) {
    console.error(error);
    return { error: 'An unexpected error occurred.' };
  }
}
