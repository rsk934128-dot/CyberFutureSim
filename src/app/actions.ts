'use server';

import {
  aiAssistedPhishingAutomation,
  type AiAssistedPhishingAutomationInput,
  type AiAssistedPhishingAutomationOutput,
} from '@/ai/flows/ai-assisted-phishing-tool';
import { z } from 'zod';

const AiAssistedPhishingAutomationInputSchema = z.object({
  targetEmail: z.string().email(),
  topic: z.string(),
  tone: z.enum(['formal', 'informal', 'friendly']),
});

export async function generatePhishingEmail(
  input: AiAssistedPhishingAutomationInput
): Promise<{ success: true; data: AiAssistedPhishingAutomationOutput } | { success: false; error: string }> {
  const parsedInput = AiAssistedPhishingAutomationInputSchema.safeParse(input);
  if (!parsedInput.success) {
    return { success: false, error: parsedInput.error.message };
  }

  try {
    const output = await aiAssistedPhishingAutomation(parsedInput.data);
    return { success: true, data: output };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate phishing email.' };
  }
}
