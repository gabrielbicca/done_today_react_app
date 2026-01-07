import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Habit } from '../types';
import { Colors, Spacing, BorderRadius } from '../constants/theme';
import { getTodayDate, getLast7Days } from '../utils/date';
import { startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';

interface HabitItemProps {
  habit: Habit;
  onToggle: (id: string, date: string) => void;
  theme: typeof Colors.light;
}

export const HabitItem = ({ habit, onToggle, theme }: HabitItemProps) => {
  const today = getTodayDate();
  const isCompleted = habit.completedDates.includes(today);
  const habitColor = habit.color || theme.primary;
  
  // Daily Progress
  const dailyTarget = habit.dailyTarget || 1;
  const dailyCount = (habit.dailyProgress || {})[today] || 0;

  // Weekly Progress Calculation
  const getWeeklyProgress = () => {
    const now = new Date();
    const start = startOfWeek(now, { weekStartsOn: 0 }); // Sunday start
    const end = endOfWeek(now, { weekStartsOn: 0 });
    const daysInWeek = eachDayOfInterval({ start, end });
    
    const completedInWeek = daysInWeek.filter(day => {
      const dateStr = day.toISOString().split('T')[0];
      return habit.completedDates.includes(dateStr);
    }).length;

    return completedInWeek;
  };

  const weeklyProgress = getWeeklyProgress();
  const targetFrequency = habit.frequency || 7;

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { 
          backgroundColor: theme.card, 
          borderColor: theme.border,
          shadowColor: theme.text
        },
      ]}
      onPress={() => onToggle(habit.id, today)}
      activeOpacity={0.9}
    >
      <View style={[styles.indicator, { backgroundColor: habitColor }]} />
      
      <View style={styles.contentContainer}>
        <View style={styles.mainRow}>
          <View style={styles.info}>
            <Text style={[styles.text, { color: theme.text }]}>{habit.name}</Text>
            
            <View style={styles.metaContainer}>
              <View style={styles.progressBadge}>
                <Feather name="target" size={12} color={theme.subtext} />
                <Text style={[styles.metaText, { color: theme.subtext }]}>
                  {weeklyProgress}/{targetFrequency} na semana
                </Text>
              </View>
              {habit.duration && (
                <View style={styles.progressBadge}>
                  <Feather name="clock" size={12} color={theme.subtext} />
                  <Text style={[styles.metaText, { color: theme.subtext }]}>
                    {habit.duration} min
                  </Text>
                </View>
              )}
            </View>
          </View>

          <TouchableOpacity 
            style={[
              styles.checkbox,
              { 
                borderColor: isCompleted ? habitColor : theme.border,
                backgroundColor: isCompleted ? habitColor : 'transparent'
              },
            ]}
            onPress={() => onToggle(habit.id, today)}
            activeOpacity={0.6}
          >
            {isCompleted ? (
              <Feather name="check" size={24} color="#FFFFFF" />
            ) : (
              <View style={[styles.checkboxInner, { backgroundColor: theme.secondary }]} />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: BorderRadius.l,
    borderWidth: 1,
    marginBottom: Spacing.m,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  indicator: {
    width: 6,
    height: '100%',
  },
  contentContainer: {
    flex: 1,
    padding: Spacing.m,
  },
  mainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  info: {
    flex: 1,
    marginRight: Spacing.m,
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: Spacing.xs,
    letterSpacing: -0.5,
  },
  metaContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  progressBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    fontWeight: '500',
  },
  checkbox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxInner: {
    width: 32,
    height: 32,
    borderRadius: 16,
    opacity: 0.5,
  },
});
