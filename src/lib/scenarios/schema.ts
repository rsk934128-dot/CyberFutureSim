export interface TimelineEvent {
  tick: number;
  description: string;
  riskChange: number;
}

export type AttackType = 'phishing' | 'ransomware' | 'insider-threat' | 'supply-chain' | 'quantum-breach';
export type Difficulty = 'easy' | 'medium' | 'hard';


export interface ScenarioBlueprint {
  scenarioId: string;
  name: string;
  type: AttackType;
  difficulty: Difficulty;
  duration: number; // in ticks
  timelineEvents: TimelineEvent[];
  riskCurve: Array<{ tick: number; value: number }>;
  auditSeed: string[];
}
