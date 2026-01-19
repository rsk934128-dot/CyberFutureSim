'use client';

import { useAnalytics } from '@/lib/analytics/context';
import { useTranslation } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Download } from 'lucide-react';
import { exportCSV, exportPDF, exportAuditCSV, exportAuditJSON } from '@/lib/analytics/export';

export default function ReportsPage() {
  const { t } = useTranslation();
  const { runs } = useAnalytics();

  const handleExportSummaryCSV = () => {
    if (runs.length > 0) {
      exportCSV(runs);
    }
  };

  const handleExportSummaryPDF = () => {
    if (runs.length > 0) {
      exportPDF(runs);
    }
  };

  const handleExportAuditCSV = () => {
    if (runs.length > 0) {
      const lastRun = runs[runs.length - 1];
      exportAuditCSV(lastRun.auditLog);
    }
  };

  const handleExportAuditJSON = () => {
    if (runs.length > 0) {
      const lastRun = runs[runs.length - 1];
      exportAuditJSON(lastRun.auditLog);
    }
  };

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
            {t('export')} simulation run summaries and audit logs.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Run Summaries</h3>
            <div className="flex gap-4">
              <Button onClick={handleExportSummaryCSV} disabled={runs.length === 0}>
                <Download className="mr-2 h-4 w-4" />
                {t('exportSummaryCsv' as any)}
              </Button>
              <Button onClick={handleExportSummaryPDF} disabled={runs.length === 0}>
                <Download className="mr-2 h-4 w-4" />
                {t('exportSummaryPdf' as any)}
              </Button>
            </div>
          </div>
           <div>
            <h3 className="font-semibold mb-2">Audit Logs (Last Run)</h3>
            <div className="flex gap-4">
              <Button onClick={handleExportAuditCSV} variant="secondary" disabled={runs.length === 0}>
                <Download className="mr-2 h-4 w-4" />
                {t('exportAuditCsv' as any)}
              </Button>
              <Button onClick={handleExportAuditJSON} variant="secondary" disabled={runs.length === 0}>
                <Download className="mr-2 h-4 w-4" />
                {t('exportAuditJson' as any)}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
