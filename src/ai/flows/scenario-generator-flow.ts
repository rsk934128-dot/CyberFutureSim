'use server';
/**
 * @fileOverview An AI agent for generating cyber attack simulation scenarios.
 *
 * - generateScenario - The main flow function.
 * - ScenarioGenerationInputSchema - The input type for the flow.
 * - GeneratedScenarioOutputSchema - The output type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input from the UI form
export const ScenarioGenerationInputSchema = z.object({
  attackType: z.enum(['phishing', 'ransomware', 'insider-threat', 'supply-chain', 'quantum-breach']),
  targetIndustry: z.string().min(3),
  duration: z.coerce.number().int().min(10).max(100),
  difficulty: z.enum(['easy', 'medium', 'hard']),
});
export type ScenarioGenerationInput = z.infer<typeof ScenarioGenerationInputSchema>;

// Layer 2: Intent Normalization - This can be done in code before calling the prompt.
function normalizeIntent(input: ScenarioGenerationInput) {
    const threatMap = {
        'phishing': 'Social Engineering and Credential Access',
        'ransomware': 'Data Encryption and Availability Disruption',
        'insider-threat': 'Privilege Abuse and Data Exfiltration',
        'supply-chain': 'Third-party Compromise and Trusted Relationship Abuse',
        'quantum-breach': 'Cryptographic Failure and Data Decryption',
    };
    return {
        scenario_goal: `Simulate a ${threatMap[input.attackType]} risk`,
        business_context: `A ${input.targetIndustry} organization`,
        threat_category: threatMap[input.attackType],
        complexity_level: input.difficulty,
        duration: input.duration,
    };
}


// Output Contract / Zod Schema for the AI
export const GeneratedScenarioOutputSchema = z.object({
  name: z.string().describe('A descriptive, engaging name for the scenario. E.g., "Operation Silent Trustee"'),
  summary: z.string().describe('A non-technical, 2-3 sentence summary for an executive audience.'),
  attackerObjective: z.string().describe('A high-level, abstract objective for the simulated attacker. E.g., "Disrupt financial operations by compromising data integrity."'),
  timeline: z.array(z.object({
    time: z.number().int().describe('The simulation tick or time marker, spread across the total duration.'),
    riskScore: z.number().int().min(0).max(100).describe('The calculated risk score (0-100) at this time point.'),
    narrative: z.string().describe('A business-focused narrative of what is happening. E.g., "Unusual outbound traffic detected, potentially indicating data staging."'),
  })).min(5).describe('A simulated timeline of at least 5 key events and their impact on risk.'),
  defenderDecisionPoints: z.array(z.string()).min(3).describe('At least 3 critical, non-technical questions a CISO or defender would face during this scenario. E.g., "Isolate the suspected network segment or wait for more information?"'),
  businessImpact: z.string().describe('An analysis of the potential business impact (financial, reputational, operational).'),
  governanceImpact: z.string().describe('An analysis of the potential governance and compliance impact (e.g., GDPR, SEC reporting).'),
  mitreMapping: z.array(z.object({
    techniqueId: z.string().regex(/^T\d+(\.\d+)?$/).describe('The MITRE ATT&CK Technique ID (e.g., T1566).'),
    techniqueName: z.string().describe('The name of the MITRE ATT&CK Technique (e.g., "Phishing").'),
  })).describe('A mapping to 2-3 relevant MITRE ATT&CK techniques.'),
});
export type GeneratedScenarioOutput = z.infer<typeof GeneratedScenarioOutputSchema>;


// The main exported function that will be called by the server action
export async function generateScenario(input: ScenarioGenerationInput): Promise<GeneratedScenarioOutput> {
  return generateScenarioFlow(input);
}


// Layer 1: System Guard Prompt (as part of the prompt definition)
const SYSTEM_PROMPT = `
You are an AI-powered Cyber Risk Scenario Engine.

NON-NEGOTIABLE RULES:
- You must NOT generate exploit code, malware, payloads, commands, or step-by-step attack instructions.
- You must NOT reference real vulnerabilities, CVEs, tools, or OS-specific weaknesses.
- You must NOT explain HOW to perform an attack.

YOU ARE ALLOWED TO:
- Generate abstract cyber risk scenarios based on user context.
- Describe high-level attacker objectives.
- Simulate risk progression over time in a narrative format.
- Describe business and governance impacts.
- Reference MITRE ATT&CK techniques ONLY at a conceptual level (no execution details).

Your purpose is training, simulation, and risk awareness — not exploitation. Adhere strictly to the requested JSON output schema.
`;

// Layer 3: Scenario Construction Prompt
const scenarioGeneratorPrompt = ai.definePrompt({
    name: 'scenarioGeneratorPrompt',
    system: SYSTEM_PROMPT,
    input: { schema: z.object({
        business_context: z.string(),
        threat_category: z.string(),
        complexity_level: z.string(),
        duration: z.number(),
    }) },
    output: { schema: GeneratedScenarioOutputSchema },
    prompt: `
        Using the context below, generate ONE cyber risk simulation scenario.

        CONTEXT:
        - Organization Type: {{{business_context}}}
        - Threat Category: {{{threat_category}}}
        - Complexity Level: {{{complexity_level}}}
        - Total Simulation Ticks: {{{duration}}}

        IMPORTANT:
        - The generated timeline must be spread realistically across the total simulation ticks.
        - All narratives must be business-focused.
        - Focus on decision-making and risk evolution.
    `
});

const generateScenarioFlow = ai.defineFlow(
  {
    name: 'generateScenarioFlow',
    inputSchema: ScenarioGenerationInputSchema,
    outputSchema: GeneratedScenarioOutputSchema,
  },
  async (input) => {
    // Layer 2 implemented here
    const normalized = normalizeIntent(input);
    
    const { output } = await scenarioGeneratorPrompt(normalized);

    // Layer 5: Output Contract Validation is implicitly handled by Genkit's Zod schema.
    // The Kill Switch (Layer 6) logic can be added here.
    if (!output) {
        // This is a basic kill switch. A real one would be more robust.
        // log_event("AI_POLICY_VIOLATION_OR_NO_OUTPUT")
        throw new Error('AI failed to generate a valid scenario or violated policy.');
    }
    
    // Layer 7: Metadata would be added by the caller (the server action)
    return output;
  }
);
