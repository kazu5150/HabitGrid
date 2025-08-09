import React, { createContext, useContext, ReactNode } from 'react';
import { RecordsContextType } from '../types';
import { useRecords } from '../hooks/useRecords';

const RecordContext = createContext<RecordsContextType | undefined>(undefined);

interface RecordProviderProps {
  children: ReactNode;
}

export const RecordProvider: React.FC<RecordProviderProps> = ({ children }) => {
  const recordsData = useRecords();

  return (
    <RecordContext.Provider value={recordsData}>
      {children}
    </RecordContext.Provider>
  );
};

export const useRecordContext = () => {
  const context = useContext(RecordContext);
  if (context === undefined) {
    throw new Error('useRecordContext must be used within a RecordProvider');
  }
  return context;
};