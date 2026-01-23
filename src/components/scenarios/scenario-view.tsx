'use client';

import { useState, useRef, useCallback } from 'react';
import type { Scenario } from '@/lib/simulation/scenarios';
import { useSimulation } from '@/hooks/use-simulation';
import { ControlPanel } from '@/components/scenarios/control-panel';
import { RiskMeter } from '@/components/scenarios/widgets/risk-meter';
import { TimelineGraph } from '@/components/scenarios/widgets/timeline-graph';
import { StatusPanel } from '@/components/scenarios/widgets/status-panel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from '@/lib/i18n';
import { useAnalytics } from '@/lib/analytics/context';
import { buildScenarioRun } from '@/lib/analytics/engine';
import type { AuditEntry, AuditEvent } from '@/lib/analytics/models';

// A simple, non-cryptographic hash function for demonstration
const simpleHash = (str: string): string => {
  let hash = 0;
  if (str.length === 0) return hash.toString(16);
  for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash |= 0; // Convert to 32bit integer
  }
  return hash.toString(16);
};

interface ScenarioViewProps {
  scenario: Scenario;
  scenarioName: string;
}

export function ScenarioView({ scenario, scenarioName }: ScenarioViewProps) {
  const { metrics, status, start, pause, reset } = useSimulation(scenario);
  const { t } = useTranslation();
  const { addRun } = useAnalytics();

  const [auditLog, setAuditLog] = useState<AuditEntry[]>([]);
  const startTimeRef = useRef<number>(0);

  const addAuditEntry = useCallback((event: AuditEvent, details?: string) => {
    setAuditLog(prev => {
      const prevHash = prev.length > 0 ? prev[prev.length - 1].hash : null;
      const timestamp = Date.now();
      
      const entryDataToHash = { timestamp, event, details, prevHash };
      const hash = simpleHash(JSON.stringify(entryDataToHash));
      
      const newEntry: AuditEntry = { timestamp, event, details, hash, prevHash };
      return [...prev, newEntry];
    });
  }, []);

  const handleStart = useCallback(() => {
    if (status === 'not-started') {
      startTimeRef.current = Date.now();
      addAuditEntry('start');
    }
    start();
  }, [start, status, addAuditEntry]);

  const handlePause = useCallback(() => {
    addAuditEntry('pause');
    pause();
  }, [pause, addAuditEntry]);

  const handleReset = useCallback(() => {
    if (status !== 'not-started') {
      const prevHash = auditLog.length > 0 ? auditLog[auditLog.length - 1].hash : null;
      const timestamp = Date.now();
      const event: AuditEvent = 'reset';
      const details = undefined;
      const entryDataToHash = { timestamp, event, details, prevHash };
      const hash = simpleHash(JSON.stringify(entryDataToHash));
      const finalEntry: AuditEntry = { timestamp, event, details, hash, prevHash };

      const finalLog: AuditEntry[] = [...auditLog, finalEntry];

      if (metrics.timeline.length > 0) {
          const run = buildScenarioRun(
              scenario.name,
              metrics.timeline,
              finalLog,
              startTimeRef.current
          );
          addRun(run);
      }
    }
    setAuditLog([]);
    reset();
  }, [status, reset, addRun, auditLog, metrics.timeline, scenario.name]);


  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle className="font-headline text-xl flex items-center justify-between">
          <span>{t('simulation')}</span>
          <ControlPanel status={status} onStart={handleStart} onPause={handlePause} onReset={handleReset} />
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <RiskMeter value={metrics.riskScore} />
            <StatusPanel
              tick={metrics.timeline.length}
              risk={metrics.riskScore}
              scenario={scenarioName}
              status={status}
            />
          </div>
          <div className="lg:col-span-2">
            <TimelineGraph timeline={metrics.timeline} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
