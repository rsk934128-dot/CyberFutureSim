'use client';

import { ResponsiveContainer, RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from '@/lib/i18n';

interface RiskMeterProps {
  value: number;
}

export function RiskMeter({ value }: RiskMeterProps) {
  const { t } = useTranslation();
  const color = value < 30 ? '#22c55e' : value < 70 ? '#facc15' : '#ef4444';
  const data = [{ name: 'risk', value }];

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-center font-headline">{t('riskScore')}</CardTitle>
      </CardHeader>
      <CardContent className="h-48 relative">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            innerRadius="70%"
            outerRadius="100%"
            data={data}
            startAngle={180}
            endAngle={0}
            barSize={20}
          >
            <PolarAngleAxis
              type="number"
              domain={[0, 100]}
              angleAxisId={0}
              tick={false}
            />
            <RadialBar
              background
              dataKey="value"
              angleAxisId={0}
              fill={color}
              cornerRadius={10}
            />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl font-bold font-code" style={{ color }}>
            {value}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
