'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { TimeSeriesData } from '@/lib/types';

interface DataContextValue {
  initialData: TimeSeriesData;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

interface DataProviderProps {
  children: ReactNode;
  initialData: TimeSeriesData;
}

/**
 * Context provider for sharing initial data across components
 */
export function DataProvider({ children, initialData }: DataProviderProps) {
  return (
    <DataContext.Provider value={{ initialData }}>
      {children}
    </DataContext.Provider>
  );
}

export function useDataContext() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useDataContext must be used within DataProvider');
  }
  return context;
}
