'use client';

import { useState, useEffect, useRef } from 'react';
import { PerformanceMetrics } from '@/lib/types';
import { FPSCounter, getMemoryUsage } from '@/lib/performanceUtils';

/**
 * Hook to monitor real-time performance metrics
 */
export function usePerformanceMonitor(dataPointCount: number = 0): PerformanceMetrics {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 0,
    frameTime: 0,
    memoryUsage: 0,
    dataPoints: dataPointCount,
    renderTime: 0,
  });

  const fpsCounter = useRef(new FPSCounter());
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    let lastTime = performance.now();

    const updateMetrics = () => {
      const now = performance.now();
      const frameTime = now - lastTime;
      lastTime = now;

      const fps = fpsCounter.current.update();
      const memoryUsage = getMemoryUsage();

      setMetrics((prev) => ({
        ...prev,
        fps,
        frameTime,
        memoryUsage,
        dataPoints: dataPointCount,
      }));

      animationFrameId.current = requestAnimationFrame(updateMetrics);
    };

    animationFrameId.current = requestAnimationFrame(updateMetrics);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [dataPointCount]);

  return metrics;
}
