import React, { createContext, useContext, ReactNode } from 'react';
import { HabitsContextType } from '../types';
import { useHabits } from '../hooks/useHabits';

const HabitContext = createContext<HabitsContextType | undefined>(undefined);

interface HabitProviderProps {
  children: ReactNode;
}

export const HabitProvider: React.FC<HabitProviderProps> = ({ children }) => {
  const habitsData = useHabits();

  return (
    <HabitContext.Provider value={habitsData}>
      {children}
    </HabitContext.Provider>
  );
};

export const useHabitContext = () => {
  const context = useContext(HabitContext);
  if (context === undefined) {
    throw new Error('useHabitContext must be used within a HabitProvider');
  }
  return context;
};