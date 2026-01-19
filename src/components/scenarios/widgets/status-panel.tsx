'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from '@/lib/i18n';
import type { SimulationStatus } from '@/hooks/use-simulation';
import { cn } from '@/lib/utils';

interface StatusPanelProps {
  tick: number;
  risk: number;
  scenario: string;
  status: SimulationStatus;
}

export function StatusPanel({ tick, risk, scenario, status }: StatusPanelProps) {
  const { t } = useTranslation();
  
  const statusColors = {
    'running': 'text-green-400',
    'paused': 'text-yellow-400',
    'stopped': 'text-red-500',
    'not-started': 'text-muted-foreground'
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">{t('liveSimulationMetrics')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 font-code text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">{t('scenario')}:</span>
          <span>{scenario}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">{t('status')}:</span>
          <span className={cn('font-bold', statusColors[status])}>{t(status)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">{t('tick')}:</span>
          <span>{tick}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">{t('riskScore')}:</span>
          <span>{risk}%</span>
        </div>
      </CardContent>
    </Card>
  );
}
