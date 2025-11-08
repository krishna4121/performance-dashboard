'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { DataPoint } from '@/lib/types';

interface UseVirtualizationOptions {
  data: DataPoint[];
  itemHeight: number;
  containerHeight: number;
  overscan?: number;
}

/**
 * Hook for virtualizing large lists of data
 */
export function useVirtualization(options: UseVirtualizationOptions) {
  const { data, itemHeight, containerHeight, overscan = 5 } = options;
  
  const [scrollTop, setScrollTop] = useState(0);

  // Calculate visible range
  const { startIndex, endIndex, totalHeight, offsetY } = useMemo(() => {
    const totalHeight = data.length * itemHeight;
    const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
    const endIndex = Math.min(
      data.length - 1,
      Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan
    );
    const offsetY = startIndex * itemHeight;

    return { startIndex, endIndex, totalHeight, offsetY };
  }, [scrollTop, data.length, itemHeight, containerHeight, overscan]);

  // Get visible items
  const visibleItems = useMemo(() => {
    return data.slice(startIndex, endIndex + 1);
  }, [data, startIndex, endIndex]);

  // Handle scroll
  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  return {
    visibleItems,
    totalHeight,
    offsetY,
    handleScroll,
  };
}
