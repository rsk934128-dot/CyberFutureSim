'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/lib/theme-provider';
import { useTranslation } from '@/lib/i18n';
import { Button } from '@/components/ui/button';

export function Topbar() {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useTranslation();

  return (
    <header className="h-16 flex-shrink-0 flex items-center justify-end px-6 border-b border-border/20 bg-card">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          <Button
            variant={language === 'en' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setLanguage('en')}
            className={language === 'en' ? 'font-bold' : ''}
          >
            EN
          </Button>
          <Button
             variant={language === 'bn' ? 'secondary' : 'ghost'}
             size="sm"
             onClick={() => setLanguage('bn')}
             className={language === 'bn' ? 'font-bold' : ''}
          >
            BN
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </div>
    </header>
  );
}
