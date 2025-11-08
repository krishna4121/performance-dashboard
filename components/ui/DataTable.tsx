'use client';

import React from 'react';
import { DataPoint } from '@/lib/types';
import { useVirtualization } from '@/hooks/useVirtualization';
import { Card } from '@/components/ui/card';

interface DataTableProps {
  data: DataPoint[];
  maxHeight?: number;
}

/**
 * Virtualized data table for displaying large datasets
 */
export const DataTable = React.memo<DataTableProps>(function DataTable({
  data,
  maxHeight = 400,
}) {
  const itemHeight = 40;
  const { visibleItems, totalHeight, offsetY, handleScroll } = useVirtualization({
    data,
    itemHeight,
    containerHeight: maxHeight,
    overscan: 5,
  });

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  return (
    <Card className="overflow-hidden">
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Data Table</h3>
        <p className="text-sm text-gray-600">
          Showing {visibleItems.length} of {data.length.toLocaleString()} points
        </p>
      </div>

      <div
        className="overflow-auto"
        style={{ height: maxHeight }}
        onScroll={handleScroll}
      >
        <div style={{ height: totalHeight, position: 'relative' }}>
          <div style={{ transform: `translateY(${offsetY}px)` }}>
            <table className="w-full">
              <thead className="bg-gray-100 sticky top-0">
                <tr>
                  <th className="px-4 py-2 text-left text-sm font-semibold text-gray-900">
                    Index
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-semibold text-gray-900">
                    Timestamp
                  </th>
                  <th className="px-4 py-2 text-right text-sm font-semibold text-gray-900">
                    Value
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleItems.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-b border-gray-200 hover:bg-gray-50"
                    style={{ height: itemHeight }}
                  >
                    <td className="px-4 py-2 text-sm text-gray-600">
                      {data.indexOf(item) + 1}
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-900">
                      {formatTimestamp(item.timestamp)}
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-900 text-right font-mono">
                      {item.value.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Card>
  );
});
