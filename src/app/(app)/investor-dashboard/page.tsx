'use client';

import { useMemo, useState } from 'react';
import { useAnalytics } from '@/lib/analytics/context';
import { useTranslation } from '@/lib/i18n';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { BarChart, LineChartIcon, Activity, History, Hourglass } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { movingAverage } from '@/lib/analytics/engine';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { ScenarioRun } from '@/lib/analytics/models';

export default function InvestorDashboardPage() {
  const { t } = useTranslation();
  const { runs } = useAnalytics();
  const [selectedRunId, setSelectedRunId] = useState<string | null>(runs.length > 0 ? runs[0].id : null);

  const summary = useMemo(() => {
    if (runs.length === 0) {
      return { totalRuns: 0, avgPeakRisk: 0, avgDuration: '0s' };
    }
    const totalRuns = runs.length;
    const totalPeakRisk = runs.reduce((sum, run) => sum + run.summary.peakRisk, 0);
    const avgPeakRisk = Math.round(totalPeakRisk / totalRuns);
    const totalDuration = runs.reduce((sum, run) => sum + (run.endTime - run.startTime), 0);
    const avgDurationMs = totalDuration / totalRuns;
    const avgDuration = `${(avgDurationMs / 1000).toFixed(1)}s`;

    return { totalRuns, avgPeakRisk, avgDuration };
  }, [runs]);
  
  const selectedRun = useMemo(() => {
    if (!selectedRunId) return null;
    return runs.find(r => r.id === selectedRunId) ?? null;
  }, [runs, selectedRunId]);

  const chartData = useMemo(() => {
    if (!selectedRun) return { timeline: [], trend: [] };
    const trend = movingAverage(selectedRun.timeline.map(p => p.value), 5);
    return { timeline: selectedRun.timeline, trend };
  }, [selectedRun]);

  const handleRunChange = (runId: string) => {
    setSelectedRunId(runId);
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">{t('investorDashboard' as any)}</h1>
        <p className="text-muted-foreground mt-2">
          Advanced analytics and reporting for stakeholders.
        </p>
      </div>

      <Card className="bg-card/50">
        <CardHeader>
            <CardTitle className="font-headline">{t('allTimeSummary' as any)}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{t('totalRuns' as any)}</CardTitle>
                    <History className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{summary.totalRuns}</div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{t('avgPeakRisk' as any)}</CardTitle>
                    <BarChart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{summary.avgPeakRisk}%</div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{t('avgScenarioDuration' as any)}</CardTitle>
                    <Hourglass className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{summary.avgDuration}</div>
                </CardContent>
            </Card>
        </CardContent>
      </Card>
      
      <Card className="bg-card/50">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
                <CardTitle className="font-headline">{t('runHistory' as any)}</CardTitle>
                <CardDescription>{t('selectRun' as any)}</CardDescription>
            </div>
            {runs.length > 0 && (
                <Select onValueChange={handleRunChange} defaultValue={selectedRunId ?? undefined}>
                    <SelectTrigger className="w-[280px]">
                    <SelectValue placeholder="Select a run" />
                    </SelectTrigger>
                    <SelectContent>
                    {runs.map(run => (
                        <SelectItem key={run.id} value={run.id}>
                            {t(run.scenarioId as any)} - {new Date(run.startTime).toLocaleString()}
                        </SelectItem>
                    ))}
                    </SelectContent>
                </Select>
            )}
          </div>
        </CardHeader>
        <CardContent className="h-96">
          {selectedRun ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                margin={{ top: 5, right: 20, left: -10, bottom: 5, }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="tick" stroke="hsl(var(--muted-foreground))" data={chartData.timeline}/>
                <YAxis domain={[0, 100]} stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="value"
                  data={chartData.timeline}
                  name={t('riskOverTime' as any)}
                  stroke="hsl(var(--accent))"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  data={chartData.trend}
                  name={t('movingAverage' as any)}
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
                {t('noRuns' as any)}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
