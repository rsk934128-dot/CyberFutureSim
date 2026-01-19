'use client';

import type { Scenario } from '@/lib/simulation/scenarios';
import { useSimulation } from '@/hooks/use-simulation';
import { ControlPanel } from '@/components/scenarios/control-panel';
import { RiskMeter } from '@/components/scenarios/widgets/risk-meter';
import { TimelineGraph } from '@/components/scenarios/widgets/timeline-graph';
import { StatusPanel } from '@/components/scenarios/widgets/status-panel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from '@/lib/i18n';

interface ScenarioViewProps {
  scenario: Scenario;
  scenarioName: string;
}

export function ScenarioView({ scenario, scenarioName }: ScenarioViewProps) {
  const { metrics, status, start, pause, reset } = useSimulation(scenario);
  const { t } = useTranslation();

  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle className="font-headline text-xl flex items-center justify-between">
          <span>{t('simulation')}</span>
          <ControlPanel status={status} onStart={start} onPause={pause} onReset={reset} />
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
