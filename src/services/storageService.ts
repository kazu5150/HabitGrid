import AsyncStorage from '@react-native-async-storage/async-storage';
import { Habit, Record } from '../types';

const HABITS_KEY = 'habitgrid_habits';
const RECORDS_KEY = 'habitgrid_records';

export class StorageService {
  // Habits
  static async getHabits(): Promise<Habit[]> {
    try {
      const habitsJson = await AsyncStorage.getItem(HABITS_KEY);
      if (!habitsJson) return [];
      
      const habits = JSON.parse(habitsJson);
      return habits.map((habit: any) => ({
        ...habit,
        createdAt: new Date(habit.createdAt)
      }));
    } catch (error) {
      console.error('Error getting habits:', error);
      return [];
    }
  }

  static async saveHabits(habits: Habit[]): Promise<void> {
    try {
      const habitsJson = JSON.stringify(habits);
      await AsyncStorage.setItem(HABITS_KEY, habitsJson);
    } catch (error) {
      console.error('Error saving habits:', error);
      throw error;
    }
  }

  // Records
  static async getRecords(): Promise<Record[]> {
    try {
      const recordsJson = await AsyncStorage.getItem(RECORDS_KEY);
      if (!recordsJson) return [];
      
      return JSON.parse(recordsJson);
    } catch (error) {
      console.error('Error getting records:', error);
      return [];
    }
  }

  static async saveRecords(records: Record[]): Promise<void> {
    try {
      const recordsJson = JSON.stringify(records);
      await AsyncStorage.setItem(RECORDS_KEY, recordsJson);
    } catch (error) {
      console.error('Error saving records:', error);
      throw error;
    }
  }

  // Utility functions
  static generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  static formatDate(date: Date): string {
    return date.toISOString().split('T')[0]; // YYYY-MM-DD
  }

  static getTodayString(): string {
    return this.formatDate(new Date());
  }
}