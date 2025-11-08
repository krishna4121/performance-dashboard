// High-performance canvas utilities
import { DataPoint, ChartDimensions, ChartBounds } from './types';

/**
 * Create optimized canvas context with performance settings
 */
export function createOptimizedContext(
  canvas: HTMLCanvasElement
): CanvasRenderingContext2D | null {
  const ctx = canvas.getContext('2d', {
    alpha: false, // Disable transparency for better performance
    desynchronized: true, // Enable desynchronized rendering
  });

  if (ctx) {
    // Enable image smoothing for better quality
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
  }

  return ctx;
}

/**
 * Set canvas size with device pixel ratio for sharp rendering
 */
export function setCanvasSize(
  canvas: HTMLCanvasElement,
  width: number,
  height: number
): void {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.scale(dpr, dpr);
  }
}

/**
 * Clear canvas efficiently
 */
export function clearCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
): void {
  ctx.clearRect(0, 0, width, height);
}

/**
 * Draw background
 */
export function drawBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  color: string = '#ffffff'
): void {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, width, height);
}

/**
 * Draw grid lines for better readability
 */
export function drawGrid(
  ctx: CanvasRenderingContext2D,
  dimensions: ChartDimensions,
  bounds: ChartBounds,
  gridLines: number = 10
): void {
  const { width, height, marginLeft, marginTop, marginRight, marginBottom } = dimensions;
  const chartWidth = width - marginLeft - marginRight;
  const chartHeight = height - marginTop - marginBottom;

  ctx.strokeStyle = '#e5e7eb';
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 2]);

  // Vertical grid lines
  for (let i = 0; i <= gridLines; i++) {
    const x = marginLeft + (chartWidth * i) / gridLines;
    ctx.beginPath();
    ctx.moveTo(x, marginTop);
    ctx.lineTo(x, height - marginBottom);
    ctx.stroke();
  }

  // Horizontal grid lines
  for (let i = 0; i <= gridLines; i++) {
    const y = marginTop + (chartHeight * i) / gridLines;
    ctx.beginPath();
    ctx.moveTo(marginLeft, y);
    ctx.lineTo(width - marginRight, y);
    ctx.stroke();
  }

  ctx.setLineDash([]);
}

/**
 * Draw axes
 */
export function drawAxes(
  ctx: CanvasRenderingContext2D,
  dimensions: ChartDimensions
): void {
  const { width, height, marginLeft, marginTop, marginRight, marginBottom } = dimensions;

  ctx.strokeStyle = '#374151';
  ctx.lineWidth = 2;

  // X-axis
  ctx.beginPath();
  ctx.moveTo(marginLeft, height - marginBottom);
  ctx.lineTo(width - marginRight, height - marginBottom);
  ctx.stroke();

  // Y-axis
  ctx.beginPath();
  ctx.moveTo(marginLeft, marginTop);
  ctx.lineTo(marginLeft, height - marginBottom);
  ctx.stroke();
}

/**
 * Scale coordinates from data space to canvas space
 */
export function scalePoint(
  x: number,
  y: number,
  dimensions: ChartDimensions,
  bounds: ChartBounds
): { x: number; y: number } {
  const { width, height, marginLeft, marginTop, marginRight, marginBottom } = dimensions;
  const { minX, maxX, minY, maxY } = bounds;

  const chartWidth = width - marginLeft - marginRight;
  const chartHeight = height - marginTop - marginBottom;

  const scaledX = marginLeft + ((x - minX) / (maxX - minX)) * chartWidth;
  const scaledY = height - marginBottom - ((y - minY) / (maxY - minY)) * chartHeight;

  return { x: scaledX, y: scaledY };
}

/**
 * Draw line chart path (optimized for 10k+ points)
 */
export function drawLinePath(
  ctx: CanvasRenderingContext2D,
  points: DataPoint[],
  dimensions: ChartDimensions,
  bounds: ChartBounds,
  color: string = '#3b82f6',
  lineWidth: number = 2
): void {
  if (points.length === 0) return;

  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  ctx.beginPath();

  // Downsample if too many points for current zoom level
  const visiblePoints = downsamplePoints(points, dimensions.width);

  visiblePoints.forEach((point, index) => {
    const { x, y } = scalePoint(point.timestamp, point.value, dimensions, bounds);

    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });

  ctx.stroke();
}

/**
 * Downsample points using Largest Triangle Three Buckets (LTTB) algorithm
 * This maintains visual fidelity while reducing points for performance
 */
export function downsamplePoints(
  points: DataPoint[],
  targetWidth: number
): DataPoint[] {
  const threshold = Math.min(targetWidth * 2, points.length);

  if (points.length <= threshold) {
    return points;
  }

  const sampled: DataPoint[] = [];
  const bucketSize = (points.length - 2) / (threshold - 2);

  // Always include first point
  sampled.push(points[0]);

  for (let i = 0; i < threshold - 2; i++) {
    const avgRangeStart = Math.floor((i + 1) * bucketSize) + 1;
    const avgRangeEnd = Math.floor((i + 2) * bucketSize) + 1;
    const avgRangeLength = avgRangeEnd - avgRangeStart;

    let avgX = 0;
    let avgY = 0;

    for (let j = avgRangeStart; j < avgRangeEnd && j < points.length; j++) {
      avgX += points[j].timestamp;
      avgY += points[j].value;
    }

    avgX /= avgRangeLength;
    avgY /= avgRangeLength;

    const rangeStart = Math.floor(i * bucketSize) + 1;
    const rangeEnd = Math.floor((i + 1) * bucketSize) + 1;

    const pointAX = points[sampled.length - 1].timestamp;
    const pointAY = points[sampled.length - 1].value;

    let maxArea = -1;
    let maxAreaPoint: DataPoint = points[rangeStart];

    for (let j = rangeStart; j < rangeEnd && j < points.length; j++) {
      const area = Math.abs(
        (pointAX - avgX) * (points[j].value - pointAY) -
          (pointAX - points[j].timestamp) * (avgY - pointAY)
      );

      if (area > maxArea) {
        maxArea = area;
        maxAreaPoint = points[j];
      }
    }

    sampled.push(maxAreaPoint);
  }

  // Always include last point
  sampled.push(points[points.length - 1]);

  return sampled;
}

/**
 * Draw data points (for scatter plots)
 */
export function drawPoints(
  ctx: CanvasRenderingContext2D,
  points: DataPoint[],
  dimensions: ChartDimensions,
  bounds: ChartBounds,
  color: string = '#3b82f6',
  radius: number = 3
): void {
  ctx.fillStyle = color;

  points.forEach((point) => {
    const { x, y } = scalePoint(point.timestamp, point.value, dimensions, bounds);
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  });
}

/**
 * Draw bars (for bar charts)
 */
export function drawBars(
  ctx: CanvasRenderingContext2D,
  points: DataPoint[],
  dimensions: ChartDimensions,
  bounds: ChartBounds,
  color: string = '#3b82f6',
  barWidthRatio: number = 0.8
): void {
  if (points.length === 0) return;

  const { width, height, marginLeft, marginTop, marginRight, marginBottom } = dimensions;
  const chartWidth = width - marginLeft - marginRight;
  const chartHeight = height - marginTop - marginBottom;

  const barWidth = (chartWidth / points.length) * barWidthRatio;

  ctx.fillStyle = color;

  points.forEach((point, index) => {
    const { x, y } = scalePoint(point.timestamp, point.value, dimensions, bounds);
    const barHeight = (height - marginBottom) - y;

    ctx.fillRect(x - barWidth / 2, y, barWidth, barHeight);
  });
}

/**
 * Format number for axis labels
 */
export function formatNumber(value: number): string {
  if (Math.abs(value) >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  } else if (Math.abs(value) >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toFixed(2);
}

/**
 * Format timestamp for axis labels
 */
export function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp);
  return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
}

/**
 * Draw axis labels
 */
export function drawAxisLabels(
  ctx: CanvasRenderingContext2D,
  dimensions: ChartDimensions,
  bounds: ChartBounds,
  labelCount: number = 5
): void {
  const { width, height, marginLeft, marginTop, marginRight, marginBottom } = dimensions;
  const { minX, maxX, minY, maxY } = bounds;

  ctx.fillStyle = '#374151';
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  // X-axis labels
  for (let i = 0; i <= labelCount; i++) {
    const value = minX + ((maxX - minX) * i) / labelCount;
    const { x } = scalePoint(value, minY, dimensions, bounds);
    ctx.fillText(formatTimestamp(value), x, height - marginBottom + 10);
  }

  // Y-axis labels
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= labelCount; i++) {
    const value = minY + ((maxY - minY) * i) / labelCount;
    const { y } = scalePoint(minX, value, dimensions, bounds);
    ctx.fillText(formatNumber(value), marginLeft - 10, y);
  }
}
