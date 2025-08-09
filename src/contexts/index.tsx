import React, { ReactNode } from 'react';
import { HabitProvider } from './HabitContext';
import { RecordProvider } from './RecordContext';

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  return (
    <HabitProvider>
      <RecordProvider>
        {children}
      </RecordProvider>
    </HabitProvider>
  );
};

// Re-export context hooks for convenience
export { useHabitContext } from './HabitContext';
export { useRecordContext } from './RecordContext';