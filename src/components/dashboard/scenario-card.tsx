'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';

interface ScenarioCardProps {
  id: string;
  title: string;
  description: string;
}

export function ScenarioCard({ id, title, description }: ScenarioCardProps) {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <Card className="flex flex-col bg-card/50 hover:bg-card/80 transition-all duration-300 group hover:shadow-lg hover:shadow-accent/10 hover:border-accent/30">
      <CardHeader>
        <CardTitle className="font-headline text-xl text-foreground">{title}</CardTitle>
        <CardDescription className="h-10">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow"></CardContent>
      <CardFooter>
        <Button
          variant="ghost"
          className="w-full justify-between"
          onClick={() => router.push(`/scenarios/${id}`)}
        >
          <span>{t('start')} {t('simulation')}</span>
          <ArrowRight className="h-4 w-4 transform transition-transform group-hover:translate-x-1" />
        </Button>
      </CardFooter>
    </Card>
  );
}
