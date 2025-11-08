'use client';

import React, { useState, useMemo } from 'react';
import { ChartType } from '@/lib/types';
import { useDataStream } from '@/hooks/useDataStream';
import { usePerformanceMonitor } from '@/hooks/usePerformanceMonitor';
import { LineChart } from '@/components/charts/LineChart';
import { BarChart } from '@/components/charts/BarChart';
import { ScatterPlot } from '@/components/charts/ScatterPlot';
import { Heatmap } from '@/components/charts/Heatmap';
import { FilterPanel } from '@/components/controls/FilterPanel';
import { TimeRangeSelector } from '@/components/controls/TimeRangeSelector';
import { PerformanceMonitor } from '@/components/ui/PerformanceMonitor';
import { DataTable } from '@/components/ui/DataTable';
import { Activity } from 'lucide-react';

/**
 * Main Dashboard Page
 * High-performance real-time data visualization
 */
export default function DashboardPage() {
  const [chartType, setChartType] = useState<ChartType>('line');

  // Data stream with real-time updates
  const {
    data,
    processedData,
    isStreaming,
    toggleStreaming,
    aggregation,
    setAggregation,
    timeRange,
    setTimeRange,
    resetData,
  } = useDataStream({
    initialCount: 10000, // Start with 10k points
    updateInterval: 100, // Update every 100ms
    maxPoints: 50000, // Support up to 50k points
  });

  // Performance monitoring
  const metrics = usePerformanceMonitor(processedData.length);

  // Chart dimensions
  const chartWidth = 1200;
  const chartHeight = 500;

  // Get time bounds for range selector
  const timeBounds = useMemo(() => {
    if (data.points.length === 0) {
      return { min: 0, max: 1 };
    }
    const timestamps = data.points.map((p) => p.timestamp);
    return {
      min: Math.min(...timestamps),
      max: Math.max(...timestamps),
    };
  }, [data.points]);

  // Render appropriate chart based on selection
  const renderChart = () => {
    const props = {
      data: processedData,
      width: chartWidth,
      height: chartHeight,
    };

    switch (chartType) {
      case 'line':
        return <LineChart {...props} />;
      case 'bar':
        // Use aggregated data for bar charts to avoid overcrowding
        const barData =
          aggregation === 'none'
            ? processedData.filter((_, i) => i % 50 === 0)
            : processedData;
        return <BarChart {...props} data={barData} />;
      case 'scatter':
        return <ScatterPlot {...props} />;
      case 'heatmap':
        return <Heatmap {...props} />;
      default:
        return <LineChart {...props} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto px-6 py-6">
          <div className="flex items-center gap-3">
            <Activity className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                High-Performance Dashboard
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Real-time visualization of 10,000+ data points at 60fps
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1400px] mx-auto px-6 py-6">
        {/* Controls */}
        <FilterPanel
          chartType={chartType}
          onChartTypeChange={setChartType}
          aggregation={aggregation}
          onAggregationChange={setAggregation}
          isStreaming={isStreaming}
          onToggleStreaming={toggleStreaming}
          onReset={() => resetData(10000)}
          dataCount={processedData.length}
        />

        {/* Time Range Selector */}
        <TimeRangeSelector
          minTime={timeBounds.min}
          maxTime={timeBounds.max}
          currentRange={timeRange}
          onRangeChange={setTimeRange}
        />

        {/* Chart */}
        <div className="mb-6 bg-white rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            {chartType.charAt(0).toUpperCase() + chartType.slice(1)} Chart
          </h2>
          <div className="flex justify-center">{renderChart()}</div>
        </div>

        {/* Performance Monitor & Data Table */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PerformanceMonitor metrics={metrics} />
          <DataTable data={processedData.slice(0, 1000)} maxHeight={400} />
        </div>

        {/* Statistics */}
        <div className="mt-6 bg-white rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-sm text-gray-600">Min Value</div>
              <div className="text-2xl font-bold text-gray-900">
                {data.metadata.min.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Max Value</div>
              <div className="text-2xl font-bold text-gray-900">
                {data.metadata.max.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Average</div>
              <div className="text-2xl font-bold text-gray-900">
                {data.metadata.avg.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Total Points</div>
              <div className="text-2xl font-bold text-gray-900">
                {data.metadata.count.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
