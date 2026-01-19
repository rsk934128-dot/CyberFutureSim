'use client';

import { useMemo } from 'react';
import { useParams } from 'next/navigation';
import { ScenarioView } from '@/components/scenarios/scenario-view';
import { getScenarioById } from '@/lib/simulation/scenarios';
import { useTranslation } from '@/lib/i18n';
import AiPhishingView from '@/components/scenarios/ai-phishing-view';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ScenarioPage() {
  const params = useParams();
  const { t } = useTranslation();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const scenario = useMemo(() => {
    if (!id) return null;
    return getScenarioById(id);
  }, [id]);

  if (!scenario) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Scenario Not Found</CardTitle>
        </CardHeader>
        <CardContent>
          <p>The requested simulation scenario could not be found.</p>
        </CardContent>
      </Card>
    );
  }
  
  const scenarioName = t(`scenario-${id}` as any);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline tracking-tight">{scenarioName}</h1>
      
      {id === 'ai-phishing' && <AiPhishingView />}
      
      <ScenarioView scenario={scenario} scenarioName={scenarioName} />
    </div>
  );
}
