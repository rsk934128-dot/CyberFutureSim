export interface TimelinePoint {
  tick: number;
  value: number;
}

export type AuditEvent = 'start' | 'pause' | 'reset';

export interface AuditEntry {
  timestamp: number;
  event: AuditEvent;
  details?: string;
  hash: string;
  prevHash: string | null;
}

export interface ScenarioMetricsSummary {
  peakRisk: number;
  averageRisk: number;
  riskTrend: 'increasing' | 'decreasing' | 'stable';
}

export interface ScenarioRun {
  id: string;
  scenarioId: string;
  startTime: number;
  endTime: number;
  timeline: TimelinePoint[];
  auditLog: AuditEntry[];
  summary: ScenarioMetricsSummary;
}
