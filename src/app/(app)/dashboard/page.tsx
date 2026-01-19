'use client';

import { ScenarioCard } from '@/components/dashboard/scenario-card';
import { useTranslation } from '@/lib/i18n';

const scenarios = [
  {
    id: 'ai-phishing',
    titleKey: 'aiPhishing',
    descriptionKey: 'aiPhishingDescription',
  },
  {
    id: 'quantum-hacking',
    titleKey: 'quantumHacking',
    descriptionKey: 'quantumHackingDescription',
  },
  {
    id: 'cyber-defense',
    titleKey: 'cyberDefense',
    descriptionKey: 'cyberDefenseDescription',
  },
];

export default function DashboardPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">{t('dashboard')}</h1>
        <p className="text-muted-foreground mt-2">
          {t('visionText')}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {scenarios.map((scenario) => (
          <ScenarioCard
            key={scenario.id}
            id={scenario.id}
            title={t(scenario.titleKey as keyof IntlMessages['en'])}
            description={t(scenario.descriptionKey as keyof IntlMessages['en'])}
          />
        ))}
      </div>
    </div>
  );
}
