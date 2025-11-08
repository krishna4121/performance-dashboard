'use client';

import React from 'react';
import { AggregationPeriod, ChartType } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';

interface FilterPanelProps {
  chartType: ChartType;
  onChartTypeChange: (type: ChartType) => void;
  aggregation: AggregationPeriod;
  onAggregationChange: (period: AggregationPeriod) => void;
  isStreaming: boolean;
  onToggleStreaming: () => void;
  onReset: () => void;
  dataCount: number;
}

/**
 * Control panel for filtering and configuring the dashboard
 */
export const FilterPanel = React.memo<FilterPanelProps>(function FilterPanel({
  chartType,
  onChartTypeChange,
  aggregation,
  onAggregationChange,
  isStreaming,
  onToggleStreaming,
  onReset,
  dataCount,
}) {
  return (
    <Card className="p-4 mb-6">
      <div className="flex flex-wrap gap-4 items-center">
        {/* Chart Type Selector */}
        <div className="flex-1 min-w-[200px]">
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Chart Type
          </label>
          <Select value={chartType} onValueChange={(value) => onChartTypeChange(value as ChartType)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="line">Line Chart</SelectItem>
              <SelectItem value="bar">Bar Chart</SelectItem>
              <SelectItem value="scatter">Scatter Plot</SelectItem>
              <SelectItem value="heatmap">Heatmap</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Aggregation Selector */}
        <div className="flex-1 min-w-[200px]">
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Aggregation
          </label>
          <Select
            value={aggregation}
            onValueChange={(value) => onAggregationChange(value as AggregationPeriod)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No Aggregation</SelectItem>
              <SelectItem value="1min">1 Minute</SelectItem>
              <SelectItem value="5min">5 Minutes</SelectItem>
              <SelectItem value="1hour">1 Hour</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Controls */}
        <div className="flex gap-2">
          <Button
            onClick={onToggleStreaming}
            variant={isStreaming ? 'destructive' : 'default'}
          >
            {isStreaming ? 'Stop Stream' : 'Start Stream'}
          </Button>
          <Button onClick={onReset} variant="outline">
            Reset Data
          </Button>
        </div>

        {/* Data Count */}
        <div className="ml-auto">
          <div className="text-sm text-gray-600">
            <span className="font-semibold">{dataCount.toLocaleString()}</span> points
          </div>
        </div>
      </div>
    </Card>
  );
});
