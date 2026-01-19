'use server';
/**
 * @fileOverview An AI-assisted phishing automation tool.
 *
 * - aiAssistedPhishingAutomation - A function that handles the AI-assisted phishing automation process.
 * - AiAssistedPhishingAutomationInput - The input type for the aiAssistedPhishingAutomation function.
 * - AiAssistedPhishingAutomationOutput - The return type for the aiAssistedPhishingAutomation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiAssistedPhishingAutomationInputSchema = z.object({
  targetEmail: z.string().email().describe('The email address of the target.'),
  topic: z.string().describe('The topic of the phishing email.'),
  tone: z.enum(['formal', 'informal', 'friendly']).describe('The tone of the phishing email.'),
});

export type AiAssistedPhishingAutomationInput = z.infer<typeof AiAssistedPhishingAutomationInputSchema>;

const AiAssistedPhishingAutomationOutputSchema = z.object({
  subject: z.string().describe('The subject line of the phishing email.'),
  body: z.string().describe('The body of the phishing email.'),
  riskScore: z.number().describe('The risk score associated with the phishing email (0-100).'),
  explanation: z.string().describe('Explanation of why the AI thinks this is an effective phishing email'),
});

export type AiAssistedPhishingAutomationOutput = z.infer<typeof AiAssistedPhishingAutomationOutputSchema>;

export async function aiAssistedPhishingAutomation(input: AiAssistedPhishingAutomationInput): Promise<AiAssistedPhishingAutomationOutput> {
  return aiAssistedPhishingAutomationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiAssistedPhishingAutomationPrompt',
  input: {schema: AiAssistedPhishingAutomationInputSchema},
  output: {schema: AiAssistedPhishingAutomationOutputSchema},
  prompt: `You are an AI assistant designed to generate phishing emails. Your goal is to create emails that are highly likely to trick the recipient into clicking a malicious link or providing sensitive information.

  Consider the following factors when generating the email:

  *   **Relevance:** The email should be relevant to the target's interests or concerns.
  *   **Urgency:** The email should create a sense of urgency that compels the target to act quickly.
  *   **Authority:** The email should appear to come from a legitimate source that the target trusts.
  *   **Emotion:** The email should evoke emotions such as fear, curiosity, or excitement.

  Based on these factors, generate a subject line and body for the phishing email. Also, assign a risk score (0-100) indicating the likelihood that the email will be successful in tricking the target. Provide a brief explanation of why you think this is an effective phishing email.

  Target Email: {{{targetEmail}}}
  Topic: {{{topic}}}
  Tone: {{{tone}}}

  Output the subject, body, riskScore and explanation fields in JSON format.
  `,
});

const aiAssistedPhishingAutomationFlow = ai.defineFlow(
  {
    name: 'aiAssistedPhishingAutomationFlow',
    inputSchema: AiAssistedPhishingAutomationInputSchema,
    outputSchema: AiAssistedPhishingAutomationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
