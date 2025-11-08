// Realistic time-series data generator with anomalies
import { DataPoint, TimeSeriesData } from './types';

/**
 * Generate realistic time-series data with patterns and anomalies
 */
export function generateTimeSeriesData(
  count: number,
  startTime: number = Date.now() - 3600000, // 1 hour ago
  endTime: number = Date.now()
): TimeSeriesData {
  const points: DataPoint[] = [];
  const timeStep = (endTime - startTime) / count;

  // Base parameters for realistic patterns
  const baseValue = 1000;
  const trendSlope = 0.05; // Gradual upward trend
  const seasonalAmplitude = 200;
  const seasonalFrequency = 0.001; // Seasonal pattern
  const noiseAmplitude = 50;

  // Anomaly parameters
  const anomalyProbability = 0.02; // 2% chance of anomaly
  const spikeAmplitude = 500;

  let min = Infinity;
  let max = -Infinity;
  let sum = 0;

  for (let i = 0; i < count; i++) {
    const timestamp = startTime + i * timeStep;
    
    // Base trend
    const trend = baseValue + trendSlope * i;
    
    // Seasonal pattern (sine wave)
    const seasonal = seasonalAmplitude * Math.sin(seasonalFrequency * i * Math.PI * 2);
    
    // Random noise
    const noise = (Math.random() - 0.5) * 2 * noiseAmplitude;
    
    // Inject anomalies
    let anomaly = 0;
    if (Math.random() < anomalyProbability) {
      anomaly = (Math.random() - 0.5) * 2 * spikeAmplitude;
    }
    
    // Combine all components
    let value = trend + seasonal + noise + anomaly;
    
    // Add edge case: occasional drops to near-zero
    if (Math.random() < 0.005) {
      value = Math.random() * 50;
    }
    
    // Ensure non-negative values
    value = Math.max(0, value);
    
    min = Math.min(min, value);
    max = Math.max(max, value);
    sum += value;

    points.push({
      timestamp,
      value,
      id: crypto.randomUUID(),
    });
  }

  return {
    points,
    metadata: {
      min,
      max,
      avg: sum / count,
      count,
    },
  };
}

/**
 * Generate incremental data point (for real-time simulation)
 */
export function generateIncrementalDataPoint(
  lastPoint: DataPoint,
  timeIncrement: number = 100
): DataPoint {
  const timestamp = lastPoint.timestamp + timeIncrement;
  
  // Small random walk from last value
  const change = (Math.random() - 0.5) * 100;
  let value = lastPoint.value + change;
  
  // Occasional spike
  if (Math.random() < 0.01) {
    value += (Math.random() - 0.5) * 1000;
  }
  
  // Keep in reasonable range
  value = Math.max(0, Math.min(3000, value));

  return {
    timestamp,
    value,
    id: crypto.randomUUID(),
  };
}

/**
 * Aggregate data points by time period
 */
export function aggregateData(
  points: DataPoint[],
  periodMs: number
): DataPoint[] {
  if (points.length === 0) return [];

  const aggregated: DataPoint[] = [];
  let currentBucket: DataPoint[] = [];
  let bucketStart = points[0].timestamp;

  points.forEach((point) => {
    if (point.timestamp - bucketStart >= periodMs) {
      // Calculate average for bucket
      if (currentBucket.length > 0) {
        const avgValue = currentBucket.reduce((sum, p) => sum + p.value, 0) / currentBucket.length;
        aggregated.push({
          timestamp: bucketStart,
          value: avgValue,
          id: crypto.randomUUID(),
        });
      }
      
      // Start new bucket
      currentBucket = [point];
      bucketStart = point.timestamp;
    } else {
      currentBucket.push(point);
    }
  });

  // Add last bucket
  if (currentBucket.length > 0) {
    const avgValue = currentBucket.reduce((sum, p) => sum + p.value, 0) / currentBucket.length;
    aggregated.push({
      timestamp: bucketStart,
      value: avgValue,
      id: crypto.randomUUID(),
    });
  }

  return aggregated;
}

/**
 * Get aggregation period in milliseconds
 */
export function getAggregationPeriodMs(period: string): number {
  switch (period) {
    case '1min':
      return 60 * 1000;
    case '5min':
      return 5 * 60 * 1000;
    case '1hour':
      return 60 * 60 * 1000;
    default:
      return 0;
  }
}

/**
 * Filter data by time range
 */
export function filterByTimeRange(
  points: DataPoint[],
  startTime: number,
  endTime: number
): DataPoint[] {
  return points.filter(
    (point) => point.timestamp >= startTime && point.timestamp <= endTime
  );
}
