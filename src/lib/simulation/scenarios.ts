export interface ScenarioMetrics {
  riskScore: number;
  timeline: Array<{ tick: number; value: number }>;
}

export abstract class Scenario {
  public name: string = 'Scenario';
  protected metrics: ScenarioMetrics = { riskScore: 0, timeline: [] };
  protected tick: number = 0;

  abstract update(): void;

  public runTick(): void {
    this.tick++;
    this.update();
  }

  public reset(): void {
    this.metrics = { riskScore: 0, timeline: [] };
    this.tick = 0;
    this.update(); // Set initial state
  }
  
  public getMetrics(): ScenarioMetrics {
    return { ...this.metrics };
  }
}

export class AIPhishingScenario extends Scenario {
  public name = 'scenario-ai-phishing';
  private userAwareness = 0.2;

  constructor() {
    super();
    this.reset();
  }

  update() {
    const baseRisk = 20 + this.tick * 2;
    const awarenessEffect = this.userAwareness * 20;
    const risk = Math.min(100, Math.max(0, baseRisk - awarenessEffect));

    this.metrics.riskScore = Math.round(risk);
    if(this.tick > 0) this.metrics.timeline.push({ tick: this.tick, value: this.metrics.riskScore });

    // user awareness increases over time
    if(this.tick > 0) this.userAwareness += 0.01;
  }

  reset() {
    super.reset();
    this.userAwareness = 0.2;
    this.update();
  }
}

export class QuantumHackingScenario extends Scenario {
  public name = 'scenario-quantum-hacking';
  private encryptionStrength = 100;

  constructor() {
    super();
    this.reset();
  }

  update() {
    const quantumPower = this.tick * 3;
    this.encryptionStrength = Math.max(0, 100 - quantumPower);

    const risk = 100 - this.encryptionStrength;
    this.metrics.riskScore = Math.round(risk);
    if(this.tick > 0) this.metrics.timeline.push({ tick: this.tick, value: this.metrics.riskScore });
  }

  reset() {
    super.reset();
    this.encryptionStrength = 100;
    this.update();
  }
}

export class CyberDefenseScenario extends Scenario {
  public name = 'scenario-cyber-defense';
  private patchLevel = 0;

  constructor() {
    super();
    this.reset();
  }

  update() {
    const attackPressure = 80 - this.tick * 1.5;
    if(this.tick > 0) this.patchLevel += 1;

    const risk = Math.max(0, attackPressure - this.patchLevel * 2);
    this.metrics.riskScore = Math.round(risk);
    if(this.tick > 0) this.metrics.timeline.push({ tick: this.tick, value: this.metrics.riskScore });
  }

  reset() {
    super.reset();
    this.patchLevel = 0;
    this.update();
  }
}

export const getScenarioById = (id: string): Scenario | null => {
    switch(id) {
        case 'ai-phishing':
            return new AIPhishingScenario();
        case 'quantum-hacking':
            return new QuantumHackingScenario();
        case 'cyber-defense':
            return new CyberDefenseScenario();
        default:
            return null;
    }
}
