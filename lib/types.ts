// Core data types
export interface DataPoint {
  timestamp: number;
  value: number;
  id: string;
}

export interface TimeSeriesData {
  points: DataPoint[];
  metadata: {
    min: number;
    max: number;
    avg: number;
    count: number;
  };
}

export interface ChartDimensions {
  width: number;
  height: number;
  marginTop: number;
  marginRight: number;
  marginBottom: number;
  marginLeft: number;
}

export interface ChartBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

export interface PerformanceMetrics {
  fps: number;
  frameTime: number;
  memoryUsage: number;
  dataPoints: number;
  renderTime: number;
}

export type AggregationPeriod = '1min' | '5min' | '1hour' | 'none';

export type ChartType = 'line' | 'bar' | 'scatter' | 'heatmap';

export interface FilterOptions {
  timeRange: {
    start: number;
    end: number;
  };
  aggregation: AggregationPeriod;
  chartType: ChartType;
}

export interface HeatmapPoint {
  x: number;
  y: number;
  value: number;
}
