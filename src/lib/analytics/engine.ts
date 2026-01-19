import type { ScenarioRun, TimelinePoint, AuditEntry, ScenarioMetricsSummary } from './models';

export function computePeakRisk(timeline: TimelinePoint[]): number {
  if (timeline.length === 0) return 0;
  return Math.max(...timeline.map(p => p.value));
}

export function computeAvgRisk(timeline: TimelinePoint[]): number {
  if (timeline.length === 0) return 0;
  const sum = timeline.reduce((acc, p) => acc + p.value, 0);
  return Math.round(sum / timeline.length);
}

export function movingAverage(data: number[], windowSize: number): {tick: number, value: number}[] {
    if (windowSize > data.length || windowSize <= 0) return [];
    const result: {tick: number, value: number}[] = [];
    for (let i = 0; i <= data.length - windowSize; i++) {
        const window = data.slice(i, i + windowSize);
        const avg = window.reduce((a, b) => a + b, 0) / windowSize;
        result.push({tick: i + windowSize -1, value: Math.round(avg) });
    }
    return result;
}

function getRiskTrend(timeline: TimelinePoint[]): ScenarioMetricsSummary['riskTrend'] {
    if (timeline.length < 5) return 'stable';
    const lastPoints = timeline.slice(-5).map(p => p.value);
    const first = lastPoints[0];
    const last = lastPoints[lastPoints.length - 1];

    if (last > first + 5) return 'increasing';
    if (last < first - 5) return 'decreasing';
    return 'stable';
}

export function buildScenarioRun(
  scenarioId: string,
  timeline: TimelinePoint[],
  auditLog: AuditEntry[],
  startTime: number,
): ScenarioRun {
  const endTime = Date.now();
  const summary: ScenarioMetricsSummary = {
    peakRisk: computePeakRisk(timeline),
    averageRisk: computeAvgRisk(timeline),
    riskTrend: getRiskTrend(timeline),
  };

  return {
    id: `run_${startTime}`,
    scenarioId,
    startTime,
    endTime,
    timeline,
    auditLog,
    summary,
  };
}
