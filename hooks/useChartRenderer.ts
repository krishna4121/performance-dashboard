'use client';

import { useRef, useEffect, useCallback } from 'react';
import { DataPoint, ChartDimensions, ChartBounds } from '@/lib/types';
import { setCanvasSize, createOptimizedContext } from '@/lib/canvasUtils';

interface UseChartRendererOptions {
  width: number;
  height: number;
  data: DataPoint[];
  renderFunction: (
    ctx: CanvasRenderingContext2D,
    data: DataPoint[],
    dimensions: ChartDimensions,
    bounds: ChartBounds
  ) => void;
}

/**
 * Hook for efficient canvas-based chart rendering
 */
export function useChartRenderer(options: UseChartRendererOptions) {
  const { width, height, data, renderFunction } = options;
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);

  // Calculate chart bounds from data
  const getBounds = useCallback((): ChartBounds => {
    if (data.length === 0) {
      return { minX: 0, maxX: 1, minY: 0, maxY: 1 };
    }

    const timestamps = data.map((p) => p.timestamp);
    const values = data.map((p) => p.value);

    return {
      minX: Math.min(...timestamps),
      maxX: Math.max(...timestamps),
      minY: Math.min(...values),
      maxY: Math.max(...values),
    };
  }, [data]);

  // Get chart dimensions with margins
  const getDimensions = useCallback((): ChartDimensions => {
    return {
      width,
      height,
      marginTop: 20,
      marginRight: 20,
      marginBottom: 40,
      marginLeft: 60,
    };
  }, [width, height]);

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setCanvasSize(canvas, width, height);
    ctxRef.current = createOptimizedContext(canvas);
  }, [width, height]);

  // Render loop
  useEffect(() => {
    const ctx = ctxRef.current;
    if (!ctx || data.length === 0) return;

    const dimensions = getDimensions();
    const bounds = getBounds();

    const render = () => {
      renderFunction(ctx, data, dimensions, bounds);
      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, [data, renderFunction, getDimensions, getBounds]);

  return { canvasRef };
}
