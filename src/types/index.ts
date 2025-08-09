export interface Habit {
  id: string;
  name: string;
  createdAt: Date;
  isActive: boolean;
}

export interface Record {
  id: string;
  habitId: string;
  date: string; // YYYY-MM-DD
  completed: boolean;
}

export interface HabitWithStats extends Habit {
  currentStreak: number;
  longestStreak: number;
  totalCompleted: number;
}

export interface HabitsContextType {
  habits: Habit[];
  addHabit: (name: string) => Promise<void>;
  deleteHabit: (id: string) => Promise<void>;
  loading: boolean;
  error: string | null;
}

export interface RecordsContextType {
  records: Record[];
  getRecordsByHabit: (habitId: string) => Record[];
  getTodayRecord: (habitId: string) => Record | null;
  toggleRecord: (habitId: string, date: string) => Promise<void>;
  loading: boolean;
  error: string | null;
}