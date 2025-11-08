'use client';

import React, { useCallback } from 'react';
import { DataPoint, ChartDimensions, ChartBounds } from '@/lib/types';
import { useChartRenderer } from '@/hooks/useChartRenderer';
import {
  clearCanvas,
  drawBackground,
  drawGrid,
  drawAxes,
  drawBars,
  drawAxisLabels,
} from '@/lib/canvasUtils';

interface BarChartProps {
  data: DataPoint[];
  width: number;
  height: number;
  color?: string;
  showGrid?: boolean;
}

/**
 * High-performance bar chart component
 */
export const BarChart = React.memo<BarChartProps>(function BarChart({
  data,
  width,
  height,
  color = '#10b981',
  showGrid = true,
}) {
  const renderFunction = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      data: DataPoint[],
      dimensions: ChartDimensions,
      bounds: ChartBounds
    ) => {
      clearCanvas(ctx, dimensions.width, dimensions.height);
      drawBackground(ctx, dimensions.width, dimensions.height, '#ffffff');

      if (showGrid) {
        drawGrid(ctx, dimensions, bounds);
      }

      drawAxes(ctx, dimensions);
      drawAxisLabels(ctx, dimensions, bounds);

      // Ensure bounds start from 0 for bars
      const barBounds = { ...bounds, minY: 0 };
      drawBars(ctx, data, dimensions, barBounds, color, 0.8);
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
