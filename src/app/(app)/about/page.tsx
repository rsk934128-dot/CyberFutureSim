'use client';

import { useTranslation } from '@/lib/i18n';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight text-center">{t('aboutTitle')}</h1>
      </div>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-headline text-accent">{t('vision')}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-muted-foreground">{t('visionText')}</p>
        </CardContent>
      </Card>
      
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle className="font-headline">{t('credits')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{t('creditsText')}</p>
          </CardContent>
        </Card>

        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle className="font-headline">{t('contact')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{t('contactText')}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
