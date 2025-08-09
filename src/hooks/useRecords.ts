import { useState, useEffect, useCallback } from 'react';
import { Record } from '../types';
import { RecordService } from '../services/recordService';
import { StorageService } from '../services/storageService';

export const useRecords = () => {
  const [records, setRecords] = useState<Record[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadRecords = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const loadedRecords = await RecordService.getAllRecords();
      setRecords(loadedRecords);
    } catch (err) {
      setError(err instanceof Error ? err.message : '記録の読み込みに失敗しました');
    } finally {
      setLoading(false);
    }
  }, []);

  const getRecordsByHabit = useCallback((habitId: string): Record[] => {
    return records.filter(record => record.habitId === habitId);
  }, [records]);

  const getTodayRecord = useCallback((habitId: string): Record | null => {
    const todayString = StorageService.getTodayString();
    return records.find(
      record => record.habitId === habitId && record.date === todayString
    ) || null;
  }, [records]);

  const toggleRecord = useCallback(async (habitId: string, date?: string) => {
    try {
      setError(null);
      const targetDate = date || StorageService.getTodayString();
      const updatedRecord = await RecordService.toggleRecord(habitId, targetDate);
      
      setRecords(prev => {
        const existingIndex = prev.findIndex(
          record => record.habitId === habitId && record.date === targetDate
        );
        
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = updatedRecord;
          return updated;
        } else {
          return [...prev, updatedRecord];
        }
      });
      
      return updatedRecord;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '記録の更新に失敗しました';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  }, []);

  const getHabitStats = useCallback((habitId: string) => {
    const habitRecords = getRecordsByHabit(habitId);
    return {
      currentStreak: RecordService.calculateCurrentStreak(habitRecords),
      longestStreak: RecordService.calculateLongestStreak(habitRecords),
      totalCompleted: habitRecords.filter(record => record.completed).length
    };
  }, [getRecordsByHabit]);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  return {
    records,
    loading,
    error,
    getRecordsByHabit,
    getTodayRecord,
    toggleRecord,
    getHabitStats,
    refreshRecords: loadRecords
  };
};