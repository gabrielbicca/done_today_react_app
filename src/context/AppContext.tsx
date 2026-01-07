import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'react-native';
import { Habit, Todo, ThemeMode } from '../types';
import { Colors } from '../constants/theme';

interface AppContextData {
  habits: Habit[];
  todos: Todo[];
  themeMode: ThemeMode;
  theme: typeof Colors.light;
  isOnboardingCompleted: boolean;
  completeOnboarding: () => void;
  addHabit: (name: string, color?: string, duration?: number, frequency?: number, startDate?: string, endDate?: string, dailyTarget?: number) => void;
  toggleHabit: (id: string, date: string) => void;
  deleteHabit: (id: string) => void;
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  setThemeMode: (mode: ThemeMode) => void;
  isLoading: boolean;
}

const AppContext = createContext<AppContextData>({} as AppContextData);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [themeMode, setThemeModeState] = useState<ThemeMode>('system');
  const [isLoading, setIsLoading] = useState(true);
  const [isOnboardingCompleted, setIsOnboardingCompleted] = useState(false);
  const systemColorScheme = useColorScheme();

  const activeTheme = themeMode === 'system' 
    ? (systemColorScheme === 'dark' ? 'dark' : 'light') 
    : themeMode;

  const theme = Colors[activeTheme];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [storedHabits, storedTodos, storedTheme] = await Promise.all([
        AsyncStorage.getItem('@habits'),
        AsyncStorage.getItem('@todos'),
        AsyncStorage.getItem('@theme'),
      ]);

      if (storedHabits) setHabits(JSON.parse(storedHabits));
      if (storedTodos) setTodos(JSON.parse(storedTodos));
      if (storedTheme) setThemeModeState(storedTheme as ThemeMode);
    } catch (e) {
      console.error('Failed to load data', e);
    } finally {
      setIsLoading(false);
    }
  };

  const saveHabits = async (newHabits: Habit[]) => {
    setHabits(newHabits);
    await AsyncStorage.setItem('@habits', JSON.stringify(newHabits));
  };

  const saveTodos = async (newTodos: Todo[]) => {
    setTodos(newTodos);
    await AsyncStorage.setItem('@todos', JSON.stringify(newTodos));
  };

  const setThemeMode = async (mode: ThemeMode) => {
    setThemeModeState(mode);
    await AsyncStorage.setItem('@theme', mode);
  };

  const completeOnboarding = async () => {
    setIsOnboardingCompleted(true);
    await AsyncStorage.setItem('@onboarding', 'true');
  };

  const addHabit = (name: string, color?: string, duration?: number, frequency?: number) => {
    const newHabit: Habit = {
      id: Date.now().toString(),
      name,
      color,
      duration,
      frequency: frequency || 7, // Default to daily (7 times a week)
      completedDates: [],
    };
    saveHabits([...habits, newHabit]);
  };

  const toggleHabit = (id: string, date: string) => {
    const newHabits = habits.map(h => {
      if (h.id === id) {
        const isCompleted = h.completedDates.includes(date);
        const newDates = isCompleted
          ? h.completedDates.filter(d => d !== date)
          : [...h.completedDates, date];
        return { ...h, completedDates: newDates };
      }
      return h;
    });
    saveHabits(newHabits);
  };

  const deleteHabit = (id: string) => {
    saveHabits(habits.filter(h => h.id !== id));
  };

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
    };
    saveTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: string) => {
    const newTodos = todos.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveTodos(newTodos);
  };

  const deleteTodo = (id: string) => {
    saveTodos(todos.filter(t => t.id !== id));
  };

  return (
    <AppContext.Provider value={{
      habits, todos, themeMode, theme,
      isOnboardingCompleted, completeOnboarding,
      addHabit, toggleHabit, deleteHabit,
      addTodo, toggleTodo, deleteTodo,
      setThemeMode, isLoading
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveTodos(newTodos);
  };

  const deleteTodo = (id: string) => {
    saveTodos(todos.filter(t => t.id !== id));
  };

  return (
    <AppContext.Provider value={{
      habits, todos, themeMode, theme,
      isOnboardingCompleted, completeOnboarding,
      addHabit, toggleHabit, deleteHabit,
      addTodo, toggleTodo, deleteTodo,
      setThemeMode, isLoading
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
