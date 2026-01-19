import type { ScenarioBlueprint, AttackType, Difficulty } from './schema';

export interface ScenarioGenerationParams {
  attackType: AttackType;
  targetIndustry: string;
  duration: number;
  difficulty: Difficulty;
}

// This is a placeholder for the real AI-driven generator.
// It returns a deterministic dummy scenario for now.
export function generateScenario(params: ScenarioGenerationParams): ScenarioBlueprint {
  const difficultyMultiplier = params.difficulty === 'easy' ? 2 : params.difficulty === 'medium' ? 4 : 6;
  
  const riskCurve = Array.from({ length: params.duration }, (_, i) => {
    const tick = i + 1;
    const baseRisk = 10 + tick * (difficultyMultiplier / 2);
    const randomFactor = Math.floor(Math.random() * 10 * (i / params.duration));
    const value = Math.min(100, Math.floor(baseRisk + randomFactor));
    return { tick, value };
  });

  return {
    scenarioId: `gen_${Date.now()}`,
    name: `Generated ${params.attackType} scenario against ${params.targetIndustry}`,
    type: params.attackType,
    difficulty: params.difficulty,
    duration: params.duration,
    timelineEvents: [
      { tick: 1, description: 'Initial intrusion vector identified.', riskChange: 10 },
      { tick: Math.floor(params.duration * 0.25), description: 'Reconnaissance phase detected.', riskChange: 15 },
      { tick: Math.floor(params.duration * 0.5), description: 'Lateral movement towards critical assets.', riskChange: 30 },
      { tick: Math.floor(params.duration * 0.75), description: 'Privilege escalation achieved.', riskChange: 25 },
      { tick: params.duration, description: 'Data exfiltration or impact event initiated.', riskChange: 20 },
    ],
    riskCurve,
    auditSeed: ['Initial event', 'Reconnaissance', 'Lateral Movement', 'Privilege Escalation', 'Final event'],
  };
}
