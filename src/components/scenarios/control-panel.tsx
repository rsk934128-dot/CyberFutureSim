'use client';

import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';
import type { SimulationStatus } from '@/hooks/use-simulation';

interface ControlPanelProps {
  status: SimulationStatus;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

export function ControlPanel({ status, onStart, onPause, onReset }: ControlPanelProps) {
  const { t } = useTranslation();

  return (
    <div className="flex items-center gap-2">
      {status !== 'running' ? (
        <Button onClick={onStart} size="sm" className="bg-green-500 hover:bg-green-600 text-white">
          <Play className="mr-2 h-4 w-4" />
          {t('start')}
        </Button>
      ) : (
        <Button onClick={onPause} variant="secondary" size="sm">
          <Pause className="mr-2 h-4 w-4" />
          {t('pause')}
        </Button>
      )}
      <Button onClick={onReset} variant="destructive" size="sm" disabled={status === 'not-started'}>
        <RotateCcw className="mr-2 h-4 w-4" />
        {t('reset')}
      </Button>
    </div>
  );
}
