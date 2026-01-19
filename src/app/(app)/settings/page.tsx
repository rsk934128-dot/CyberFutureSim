'use client';

import { useTranslation } from '@/lib/i18n';
import { useTheme } from '@/lib/theme-provider';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Moon, Sun } from 'lucide-react';

export default function SettingsPage() {
  const { t, language, setLanguage } = useTranslation();
  const { theme, setTheme } = useTheme();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">{t('settings')}</h1>
        <p className="text-muted-foreground mt-2">
          Customize your application experience.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle className="font-headline">{t('language')}</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-4">
            <Button onClick={() => setLanguage('en')} variant={language === 'en' ? 'default' : 'secondary'}>English</Button>
            <Button onClick={() => setLanguage('bn')} variant={language === 'bn' ? 'default' : 'secondary'}>বাংলা</Button>
          </CardContent>
        </Card>

        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle className="font-headline">{t('theme')}</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-4">
            <Button onClick={() => setTheme('light')} variant={theme === 'light' ? 'default' : 'secondary'}>
              <Sun className="mr-2 h-4 w-4" /> {t('light')}
            </Button>
            <Button onClick={() => setTheme('dark')} variant={theme === 'dark' ? 'default' : 'secondary'}>
              <Moon className="mr-2 h-4 w-4" /> {t('dark')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
