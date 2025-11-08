// Performance monitoring utilities
import { PerformanceMetrics } from './types';

/**
 * FPS counter using requestAnimationFrame
 */
export class FPSCounter {
  private frames: number[] = [];
  private lastTime: number = performance.now();

  update(): number {
    const now = performance.now();
    const delta = now - this.lastTime;
    this.lastTime = now;

    this.frames.push(delta);

    // Keep only last 60 frames
    if (this.frames.length > 60) {
      this.frames.shift();
    }

    // Calculate average FPS
    const avgDelta = this.frames.reduce((a, b) => a + b, 0) / this.frames.length;
    return Math.round(1000 / avgDelta);
  }

  reset(): void {
    this.frames = [];
    this.lastTime = performance.now();
  }
}

/**
 * Memory usage monitor
 */
export function getMemoryUsage(): number {
  if ('memory' in performance) {
    const memory = (performance as any).memory;
    return Math.round(memory.usedJSHeapSize / 1048576); // Convert to MB
  }
  return 0;
}

/**
 * Render time tracker
 */
export class RenderTimer {
  private startTime: number = 0;

  start(): void {
    this.startTime = performance.now();
  }

  end(): number {
    return performance.now() - this.startTime;
  }
}

/**
 * Throttle function for performance
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let lastCall = 0;
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    }
  };
}

/**
 * Debounce function for performance
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

/**
 * Calculate performance score
 */
export function calculatePerformanceScore(metrics: PerformanceMetrics): number {
  // Weight factors
  const fpsWeight = 0.5;
  const renderWeight = 0.3;
  const memoryWeight = 0.2;

  // Normalize metrics (0-100)
  const fpsScore = Math.min(100, (metrics.fps / 60) * 100);
  const renderScore = Math.max(0, 100 - metrics.renderTime);
  const memoryScore = Math.max(0, 100 - (metrics.memoryUsage / 10));

  return Math.round(
    fpsScore * fpsWeight + renderScore * renderWeight + memoryScore * memoryWeight
  );
}
