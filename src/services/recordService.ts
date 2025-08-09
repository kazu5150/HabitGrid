import { Record } from '../types';
import { StorageService } from './storageService';

export class RecordService {
  static async toggleRecord(habitId: string, date: string): Promise<Record> {
    const records = await StorageService.getRecords();
    const existingRecord = records.find(
      record => record.habitId === habitId && record.date === date
    );

    if (existingRecord) {
      // Toggle existing record
      existingRecord.completed = !existingRecord.completed;
      await StorageService.saveRecords(records);
      return existingRecord;
    } else {
      // Create new completed record
      const newRecord: Record = {
        id: StorageService.generateId(),
        habitId,
        date,
        completed: true
      };
      records.push(newRecord);
      await StorageService.saveRecords(records);
      return newRecord;
    }
  }

  static async getRecordsByHabit(habitId: string): Promise<Record[]> {
    const records = await StorageService.getRecords();
    return records.filter(record => record.habitId === habitId);
  }

  static async getTodayRecord(habitId: string): Promise<Record | null> {
    const todayString = StorageService.getTodayString();
    const records = await StorageService.getRecords();
    return records.find(
      record => record.habitId === habitId && record.date === todayString
    ) || null;
  }

  static async getAllRecords(): Promise<Record[]> {
    return await StorageService.getRecords();
  }

  static calculateCurrentStreak(records: Record[]): number {
    const completedRecords = records
      .filter(record => record.completed)
      .map(record => record.date)
      .sort((a, b) => b.localeCompare(a)); // Sort descending (newest first)

    if (completedRecords.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i <= 365; i++) { // Check up to 365 days
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateString = StorageService.formatDate(checkDate);
      
      if (completedRecords.includes(dateString)) {
        streak++;
      } else if (i > 0) { // Don't break on today if not completed yet
        break;
      }
    }

    return streak;
  }

  static calculateLongestStreak(records: Record[]): number {
    const completedRecords = records
      .filter(record => record.completed)
      .map(record => record.date)
      .sort((a, b) => a.localeCompare(b)); // Sort ascending

    if (completedRecords.length === 0) return 0;

    let maxStreak = 1;
    let currentStreak = 1;

    for (let i = 1; i < completedRecords.length; i++) {
      const prevDate = new Date(completedRecords[i - 1]);
      const currDate = new Date(completedRecords[i]);
      const diffTime = currDate.getTime() - prevDate.getTime();
      const diffDays = diffTime / (1000 * 60 * 60 * 24);

      if (diffDays === 1) {
        currentStreak++;
        maxStreak = Math.max(maxStreak, currentStreak);
      } else {
        currentStreak = 1;
      }
    }

    return maxStreak;
  }
}