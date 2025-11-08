'use client';

import React from 'react';
import { PerformanceMetrics } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { calculatePerformanceScore } from '@/lib/performanceUtils';

interface PerformanceMonitorProps {
  metrics: PerformanceMetrics;
}

/**
 * Real-time performance metrics display
 */
export const PerformanceMonitor = React.memo<PerformanceMonitorProps>(
  function PerformanceMonitor({ metrics }) {
    const score = calculatePerformanceScore(metrics);

    const getScoreColor = (score: number) => {
      if (score >= 80) return 'text-green-600';
      if (score >= 60) return 'text-yellow-600';
      return 'text-red-600';
    };

    const getFpsColor = (fps: number) => {
      if (fps >= 55) return 'text-green-600';
      if (fps >= 30) return 'text-yellow-600';
      return 'text-red-600';
    };

    return (
      <Card className="p-4">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">Performance Metrics</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {/* FPS */}
          <div>
            <div className="text-sm text-gray-600 mb-1">FPS</div>
            <div className={`text-2xl font-bold ${getFpsColor(metrics.fps)}`}>
              {metrics.fps}
            </div>
            <div className="text-xs text-gray-500">Target: 60</div>
          </div>

          {/* Frame Time */}
          <div>
            <div className="text-sm text-gray-600 mb-1">Frame Time</div>
            <div className="text-2xl font-bold text-gray-900">
              {metrics.frameTime.toFixed(1)}ms
            </div>
            <div className="text-xs text-gray-500">Target: &lt;16.7ms</div>
          </div>

          {/* Memory */}
          <div>
            <div className="text-sm text-gray-600 mb-1">Memory</div>
            <div className="text-2xl font-bold text-gray-900">
              {metrics.memoryUsage}MB
            </div>
            <div className="text-xs text-gray-500">Heap Usage</div>
          </div>

          {/* Data Points */}
          <div>
            <div className="text-sm text-gray-600 mb-1">Data Points</div>
            <div className="text-2xl font-bold text-gray-900">
              {metrics.dataPoints.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">Active</div>
          </div>

          {/* Render Time */}
          <div>
            <div className="text-sm text-gray-600 mb-1">Render Time</div>
            <div className="text-2xl font-bold text-gray-900">
              {metrics.renderTime.toFixed(2)}ms
            </div>
            <div className="text-xs text-gray-500">Last Frame</div>
          </div>

          {/* Performance Score */}
          <div>
            <div className="text-sm text-gray-600 mb-1">Score</div>
            <div className={`text-2xl font-bold ${getScoreColor(score)}`}>
              {score}
            </div>
            <div className="text-xs text-gray-500">Overall</div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Status:</span>
            <span className={`font-semibold ${getScoreColor(score)}`}>
              {score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Needs Optimization'}
            </span>
          </div>
        </div>
      </Card>
    );
  }
);
