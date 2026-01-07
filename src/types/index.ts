export interface Habit {
  id: string;
  name: string;
  color?: string;
  icon?: string;
  completedDates: string[]; // ISO date strings YYYY-MM-DD
  reminderTime?: string; // ISO string or similar for notification
  duration?: number; // Duration in minutes
  frequency?: number; // Weekly frequency (1-7)
  startDate?: string; // ISO date string
  endDate?: string; // ISO date string
  dailyTarget?: number; // How many times per day (default 1)
  dailyProgress?: Record<string, number>; // Date -> count
}

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export type ThemeMode = 'light' | 'dark' | 'system';
