'use client';

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import type { ScenarioRun } from './models';

interface AnalyticsContextType {
  runs: ScenarioRun[];
  addRun: (run: ScenarioRun) => void;
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined);

export function AnalyticsProvider({ children }: { children: ReactNode }) {
  const [runs, setRuns] = useState<ScenarioRun[]>([]);

  const addRun = useCallback((run: ScenarioRun) => {
    setRuns(prevRuns => [...prevRuns, run]);
  }, []);

  const value = React.useMemo(() => ({ runs, addRun }), [runs, addRun]);

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  );
}

export function useAnalytics() {
  const context = useContext(AnalyticsContext);
  if (context === undefined) {
    throw new Error('useAnalytics must be used within an AnalyticsProvider');
  }
  return context;
}
