'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { DataPoint, TimeSeriesData, AggregationPeriod } from '@/lib/types';
import {
  generateTimeSeriesData,
  generateIncrementalDataPoint,
  aggregateData,
  getAggregationPeriodMs,
  filterByTimeRange,
} from '@/lib/dataGenerator';

interface UseDataStreamOptions {
  initialCount: number;
  updateInterval: number; // milliseconds
  maxPoints: number;
}

/**
 * Hook to manage real-time data stream with aggregation and filtering
 */
export function useDataStream(options: UseDataStreamOptions) {
  const { initialCount, updateInterval, maxPoints } = options;
  
  const [data, setData] = useState<TimeSeriesData>(() =>
    generateTimeSeriesData(initialCount)
  );
  
  const [isStreaming, setIsStreaming] = useState(false);
  const [aggregation, setAggregation] = useState<AggregationPeriod>('none');
  const [timeRange, setTimeRange] = useState<{ start: number; end: number } | null>(null);
  
  const intervalRef = useRef<number | null>(null);

  // Start/stop streaming
  const toggleStreaming = useCallback(() => {
    setIsStreaming((prev) => !prev);
  }, []);

  // Real-time data updates
  useEffect(() => {
    if (!isStreaming) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      return;
    }

    intervalRef.current = window.setInterval(() => {
      setData((prevData) => {
        const lastPoint = prevData.points[prevData.points.length - 1];
        const newPoint = generateIncrementalDataPoint(lastPoint, updateInterval);
        
        // Keep only maxPoints
        const newPoints = [...prevData.points, newPoint].slice(-maxPoints);
        
        // Update metadata
        const values = newPoints.map(p => p.value);
        const min = Math.min(...values);
        const max = Math.max(...values);
        const avg = values.reduce((a, b) => a + b, 0) / values.length;

        return {
          points: newPoints,
          metadata: {
            min,
            max,
            avg,
            count: newPoints.length,
          },
        };
      });
    }, updateInterval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isStreaming, updateInterval, maxPoints]);

  // Get processed data (with aggregation and filtering)
  const getProcessedData = useCallback((): DataPoint[] => {
    let points = data.points;

    // Apply time range filter
    if (timeRange) {
      points = filterByTimeRange(points, timeRange.start, timeRange.end);
    }

    // Apply aggregation
    if (aggregation !== 'none') {
      const periodMs = getAggregationPeriodMs(aggregation);
      points = aggregateData(points, periodMs);
    }

    return points;
  }, [data.points, timeRange, aggregation]);

  // Reset data
  const resetData = useCallback((count: number = initialCount) => {
    setData(generateTimeSeriesData(count));
    setTimeRange(null);
  }, [initialCount]);

  return {
    data,
    processedData: getProcessedData(),
    isStreaming,
    toggleStreaming,
    aggregation,
    setAggregation,
    timeRange,
    setTimeRange,
    resetData,
  };
}
