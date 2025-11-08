'use client';

import React, { useCallback, useMemo } from 'react';
import { DataPoint } from '@/lib/types';
import { useChartRenderer } from '@/hooks/useChartRenderer';
import { clearCanvas, drawBackground } from '@/lib/canvasUtils';

interface HeatmapProps {
  data: DataPoint[];
  width: number;
  height: number;
  gridSize?: number;
}

/**
 * High-performance heatmap component
 */
export const Heatmap = React.memo<HeatmapProps>(function Heatmap({
  data,
  width,
  height,
  gridSize = 50,
}) {
  // Convert time-series data to grid
  const heatmapData = useMemo(() => {
    if (data.length === 0) return [];

    const rows = Math.floor(height / gridSize);
    const cols = Math.floor(width / gridSize);
    const grid: number[][] = Array(rows)
      .fill(0)
      .map(() => Array(cols).fill(0));

    // Map data points to grid cells
    const timestamps = data.map((p) => p.timestamp);
    const minTime = Math.min(...timestamps);
    const maxTime = Math.max(...timestamps);
    const values = data.map((p) => p.value);
    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);

    data.forEach((point) => {
      const col = Math.floor(
        ((point.timestamp - minTime) / (maxTime - minTime)) * (cols - 1)
      );
      const row = Math.floor(
        ((point.value - minValue) / (maxValue - minValue)) * (rows - 1)
      );

      if (row >= 0 && row < rows && col >= 0 && col < cols) {
        grid[row][col] += 1;
      }
    });

    // Normalize
    const maxCount = Math.max(...grid.flat());
    return grid.map((row) => row.map((val) => (maxCount > 0 ? val / maxCount : 0)));
  }, [data, width, height, gridSize]);

  const renderFunction = useCallback(
    (ctx: CanvasRenderingContext2D) => {
      clearCanvas(ctx, width, height);
      drawBackground(ctx, width, height, '#ffffff');

      const rows = heatmapData.length;
      const cols = heatmapData[0]?.length || 0;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const intensity = heatmapData[row][col];
          
          // Color gradient from blue (cold) to red (hot)
          const r = Math.floor(255 * intensity);
          const g = Math.floor(128 * (1 - intensity));
          const b = Math.floor(255 * (1 - intensity));
          
          ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
          ctx.fillRect(col * gridSize, row * gridSize, gridSize, gridSize);
        }
      }

      // Draw grid lines
      ctx.strokeStyle = '#e5e7eb';
      ctx.lineWidth = 1;
      
      for (let row = 0; row <= rows; row++) {
        ctx.beginPath();
        ctx.moveTo(0, row * gridSize);
        ctx.lineTo(width, row * gridSize);
        ctx.stroke();
      }
      
      for (let col = 0; col <= cols; col++) {
        ctx.beginPath();
        ctx.moveTo(col * gridSize, 0);
        ctx.lineTo(col * gridSize, height);
        ctx.stroke();
      }
    },
    [heatmapData, width, height, gridSize]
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
