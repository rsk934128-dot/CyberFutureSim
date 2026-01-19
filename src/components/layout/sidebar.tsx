'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, LayoutDashboard, BrainCircuit, BarChart, Settings, Info, Briefcase, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/lib/i18n';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'dashboard' },
  { href: '/scenarios', icon: BrainCircuit, label: 'scenarios' },
  { href: '/scenarios/generate', icon: Sparkles, label: 'generateScenario' },
  { href: '/investor-dashboard', icon: BarChart, label: 'investorDashboard' },
  { href: '/reports', icon: Briefcase, label: 'reports' },
  { href: '/settings', icon: Settings, label: 'settings' },
  { href: '/about', icon: Info, label: 'about' },
];

export function Sidebar() {
  const pathname = usePathname();
  const { t } = useTranslation();

  return (
    <aside className="w-64 flex-shrink-0 bg-card border-r border-border/20 flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-border/20">
        <Shield className="h-8 w-8 text-accent" />
        <h1 className="ml-3 text-xl font-headline font-bold glowing-text">{t('appName')}</h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href) && (item.href !== '/scenarios' || pathname === '/scenarios');
           const isGenerateActive = pathname === '/scenarios/generate';
          
          let itemIsActive = isActive;
          if (item.href === '/scenarios') {
            itemIsActive = pathname.startsWith('/scenarios') && !isGenerateActive;
          } else if (item.href === '/scenarios/generate') {
            itemIsActive = isGenerateActive;
          }


          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                'flex items-center px-4 py-2.5 text-sm font-medium rounded-md transition-all duration-200',
                itemIsActive
                  ? 'bg-accent/10 text-accent shadow-[0_0_15px_-3px_hsla(var(--accent),0.5)]'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              )}
            >
              <item.icon className="h-5 w-5 mr-3" />
              <span>{t(item.label as keyof IntlMessages['en'])}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-border/20">
        <div className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} CyberFutureSim
        </div>
      </div>
    </aside>
  );
}
