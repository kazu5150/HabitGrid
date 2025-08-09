import { useState, useEffect, useCallback } from 'react';
import { Habit } from '../types';
import { HabitService } from '../services/habitService';

export const useHabits = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadHabits = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const loadedHabits = await HabitService.getAllHabits();
      setHabits(loadedHabits);
    } catch (err) {
      setError(err instanceof Error ? err.message : '習慣の読み込みに失敗しました');
    } finally {
      setLoading(false);
    }
  }, []);

  const addHabit = useCallback(async (name: string) => {
    try {
      setError(null);
      await HabitService.validateHabitName(name);
      const newHabit = await HabitService.createHabit(name);
      setHabits(prev => [...prev, newHabit]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '習慣の追加に失敗しました';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  }, []);

  const deleteHabit = useCallback(async (id: string) => {
    try {
      setError(null);
      await HabitService.deleteHabit(id);
      setHabits(prev => prev.filter(habit => habit.id !== id));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '習慣の削除に失敗しました';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  }, []);

  useEffect(() => {
    loadHabits();
  }, [loadHabits]);

  return {
    habits,
    loading,
    error,
    addHabit,
    deleteHabit,
    refreshHabits: loadHabits
  };
};