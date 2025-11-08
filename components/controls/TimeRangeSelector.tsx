'use client';

import React, { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';

interface TimeRangeSelectorProps {
  minTime: number;
  maxTime: number;
  currentRange: { start: number; end: number } | null;
  onRangeChange: (range: { start: number; end: number } | null) => void;
}

/**
 * Time range selector for zooming into data
 */
export const TimeRangeSelector = React.memo<TimeRangeSelectorProps>(
  function TimeRangeSelector({ minTime, maxTime, currentRange, onRangeChange }) {
    const [rangeValues, setRangeValues] = useState<[number, number]>([0, 100]);

    const handleRangeChange = useCallback(
      (values: number[]) => {
        setRangeValues([values[0], values[1]]);
        
        const start = minTime + ((maxTime - minTime) * values[0]) / 100;
        const end = minTime + ((maxTime - minTime) * values[1]) / 100;
        
        onRangeChange({ start, end });
      },
      [minTime, maxTime, onRangeChange]
    );

    const handleReset = useCallback(() => {
      setRangeValues([0, 100]);
      onRangeChange(null);
    }, [onRangeChange]);

    const formatTime = (timestamp: number) => {
      const date = new Date(timestamp);
      return date.toLocaleTimeString();
    };

    return (
      <Card className="p-4 mb-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">Time Range</label>
            <Button onClick={handleReset} variant="ghost" size="sm">
              Reset Range
            </Button>
          </div>

          <Slider
            value={rangeValues}
            onValueChange={handleRangeChange}
            min={0}
            max={100}
            step={1}
            className="w-full"
          />

          <div className="flex justify-between text-xs text-gray-600">
            <span>{formatTime(minTime + ((maxTime - minTime) * rangeValues[0]) / 100)}</span>
            <span>{formatTime(minTime + ((maxTime - minTime) * rangeValues[1]) / 100)}</span>
          </div>
        </div>
      </Card>
    );
  }
);
