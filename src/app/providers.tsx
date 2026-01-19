'use client';

import { ThemeProvider } from '@/lib/theme-provider';
import { I18nProvider } from '@/lib/i18n';
import { AnalyticsProvider } from '@/lib/analytics/context';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
        <AnalyticsProvider>
          {children}
        </AnalyticsProvider>
      </ThemeProvider>
    </I18nProvider>
  );
}
