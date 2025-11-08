'use client';

import React, { useCallback, useMemo } from 'react';
import { DataPoint, ChartDimensions, ChartBounds } from '@/lib/types';
import { useChartRenderer } from '@/hooks/useChartRenderer';
import {
  clearCanvas,
  drawBackground,
  drawGrid,
  drawAxes,
  drawLinePath,
  drawAxisLabels,
} from '@/lib/canvasUtils';

interface LineChartProps {
  data: DataPoint[];
  width: number;
  height: number;
  color?: string;
  showGrid?: boolean;
}

/**
 * High-performance line chart component
 * Optimized for 10,000+ data points at 60fps
 */
export const LineChart = React.memo<LineChartProps>(function LineChart({
  data,
  width,
  height,
  color = '#3b82f6',
  showGrid = true,
}) {
  // Memoized render function to prevent recreation
  const renderFunction = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      data: DataPoint[],
      dimensions: ChartDimensions,
      bounds: ChartBounds
    ) => {
      // Clear canvas
      clearCanvas(ctx, dimensions.width, dimensions.height);

      // Draw background
      drawBackground(ctx, dimensions.width, dimensions.height, '#ffffff');

      // Draw grid
      if (showGrid) {
        drawGrid(ctx, dimensions, bounds);
      }

      // Draw axes
      drawAxes(ctx, dimensions);

      // Draw axis labels
      drawAxisLabels(ctx, dimensions, bounds);

      // Draw line
      drawLinePath(ctx, data, dimensions, bounds, color, 2);
    },
    [color, showGrid]
  );

  const { canvasRef } = useChartRenderer({
    width,
    height,
    data,
    renderFunction,
  });

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        className="border border-gray-200 rounded-lg"
        style={{ display: 'block' }}
      />
    </div>
  );
});
