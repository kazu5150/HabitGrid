import { Habit } from '../types';
import { StorageService } from './storageService';

export class HabitService {
  static async createHabit(name: string): Promise<Habit> {
    const newHabit: Habit = {
      id: StorageService.generateId(),
      name: name.trim(),
      createdAt: new Date(),
      isActive: true
    };

    const habits = await StorageService.getHabits();
    habits.push(newHabit);
    await StorageService.saveHabits(habits);

    return newHabit;
  }

  static async deleteHabit(id: string): Promise<void> {
    const habits = await StorageService.getHabits();
    const filteredHabits = habits.filter(habit => habit.id !== id);
    await StorageService.saveHabits(filteredHabits);
  }

  static async getAllHabits(): Promise<Habit[]> {
    const habits = await StorageService.getHabits();
    return habits.filter(habit => habit.isActive);
  }

  static async validateHabitName(name: string, excludeId?: string): Promise<boolean> {
    const trimmedName = name.trim();
    if (!trimmedName || trimmedName.length === 0) {
      throw new Error('習慣名を入力してください');
    }

    if (trimmedName.length > 50) {
      throw new Error('習慣名は50文字以内で入力してください');
    }

    const habits = await StorageService.getHabits();
    const isDuplicate = habits.some(
      habit => habit.name.toLowerCase() === trimmedName.toLowerCase() && 
               habit.isActive && 
               habit.id !== excludeId
    );

    if (isDuplicate) {
      throw new Error('同じ名前の習慣が既に存在します');
    }

    return true;
  }
}