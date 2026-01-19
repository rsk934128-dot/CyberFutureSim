'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import type { Scenario, ScenarioMetrics } from '@/lib/simulation/scenarios';

type SimulationStatus = 'not-started' | 'running' | 'paused' | 'stopped';

export function useSimulation(scenario: Scenario) {
  const [metrics, setMetrics] = useState<ScenarioMetrics>(scenario.getMetrics());
  const [status, setStatus] = useState<SimulationStatus>('not-started');
  const scenarioRef = useRef<Scenario>(scenario);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const updateMetrics = useCallback(() => {
    setMetrics(scenarioRef.current.getMetrics());
  }, []);

  const stopInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    if (status === 'running') return;
    
    setStatus('running');
    stopInterval();
    intervalRef.current = setInterval(() => {
      scenarioRef.current.runTick();
      updateMetrics();
    }, 1000);
  }, [status, stopInterval, updateMetrics]);

  const pause = useCallback(() => {
    if (status !== 'running') return;
    setStatus('paused');
    stopInterval();
  }, [status, stopInterval]);

  const reset = useCallback(() => {
    stopInterval();
    setStatus('not-started');
    scenarioRef.current.reset();
    updateMetrics();
  }, [stopInterval, updateMetrics]);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      stopInterval();
    };
  }, [stopInterval]);

  useEffect(() => {
    // Reset when scenario changes
    reset();
  }, [scenario, reset]);
  
  return { metrics, status, start, pause, reset };
}
