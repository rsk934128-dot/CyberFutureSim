'use client';

import { useTranslation } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Download } from 'lucide-react';

export default function ReportsPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">{t('reports')}</h1>
        <p className="text-muted-foreground mt-2">
          Export simulation data and audit logs.
        </p>
      </div>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-headline">{t('simulation')} {t('reports')}</CardTitle>
          <CardDescription>
            {t('export')} (PDF/CSV support coming soon)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Button disabled>
              <Download className="mr-2 h-4 w-4" />
              {t('exportPdf')}
            </Button>
            <Button variant="secondary" disabled>
              <Download className="mr-2 h-4 w-4" />
              {t('exportCsv')}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
