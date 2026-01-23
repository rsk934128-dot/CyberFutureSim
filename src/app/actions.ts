'use server';

import {
  aiAssistedPhishingAutomation,
  type AiAssistedPhishingAutomationInput,
  type AiAssistedPhishingAutomationOutput,
} from '@/ai/flows/ai-assisted-phishing-tool';
import {
  generateScenario as generateScenarioFlow,
  ScenarioGenerationInputSchema,
  type GeneratedScenarioOutput,
  type ScenarioGenerationInput,
} from '@/ai/flows/scenario-generator-flow';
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

export async function generateScenarioAction(
  input: ScenarioGenerationInput
): Promise<{ success: true; data: GeneratedScenarioOutput } | { success: false; error: string }> {
  const parsedInput = ScenarioGenerationInputSchema.safeParse(input);
  if (!parsedInput.success) {
    return { success: false, error: parsedInput.error.message };
  }

  try {
    const output = await generateScenarioFlow(parsedInput.data);
    return { success: true, data: output };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to generate scenario.';
    return { success: false, error: errorMessage };
  }
}
