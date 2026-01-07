import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Dimensions } from 'react-native';
import { useApp } from '../context/AppContext';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Spacing, BorderRadius } from '../constants/theme';
import { Habit } from '../types';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, getDaysInMonth, subMonths, addMonths } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const { width } = Dimensions.get('window');

export default function ProgressScreen() {
  const { habits, theme } = useApp();
  const navigation = useNavigation<any>();
  const [currentMonth, setCurrentMonth] = React.useState(new Date());

  // Stats
  const getCompletedToday = () => {
    const today = new Date().toISOString().split('T')[0];
    return habits.filter(h => h.completedDates.includes(today)).length;
  };

  const getCompletionRate = () => {
    if (habits.length === 0) return 0;
    // Simple rate: today's completion
    const completed = getCompletedToday();
    return Math.round((completed / habits.length) * 100);
  };

  const getLongestStreak = () => {
    // Simplified streak logic placeholder
    // In a real app, we would calculate this based on consecutive days
    return habits.length > 0 ? Math.max(...habits.map(h => h.completedDates.length)) : 0;
  };

  // Calendar Logic
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getHabitsForDay = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return habits.filter(h => h.completedDates.includes(dateStr));
  };

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Progresso</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Summary Cards */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsScroll}>
          <View style={[styles.statCard, { backgroundColor: theme.card }]}>
            <View style={[styles.iconBox, { backgroundColor: theme.primarySoft }]}>
              <Feather name="check-circle" size={24} color={theme.primary} />
            </View>
            <Text style={[styles.statValue, { color: theme.text }]}>{getCompletedToday()}/{habits.length}</Text>
            <Text style={[styles.statLabel, { color: theme.subtext }]}>Hoje</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: theme.card }]}>
            <View style={[styles.iconBox, { backgroundColor: theme.accent.orange + '20' }]}>
              <Feather name="trending-up" size={24} color={theme.accent.orange} />
            </View>
            <Text style={[styles.statValue, { color: theme.text }]}>{getCompletionRate()}%</Text>
            <Text style={[styles.statLabel, { color: theme.subtext }]}>Taxa Hoje</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: theme.card }]}>
            <View style={[styles.iconBox, { backgroundColor: theme.accent.green + '20' }]}>
              <Feather name="award" size={24} color={theme.accent.green} />
            </View>
            <Text style={[styles.statValue, { color: theme.text }]}>{getLongestStreak()}</Text>
            <Text style={[styles.statLabel, { color: theme.subtext }]}>Melhor Streak</Text>
          </View>
        </ScrollView>

        {/* Monthly Calendar */}
        <View style={[styles.section, { marginTop: Spacing.l }]}>
          <View style={styles.calendarHeader}>
            <TouchableOpacity onPress={prevMonth}>
              <Feather name="chevron-left" size={24} color={theme.text} />
            </TouchableOpacity>
            <Text style={[styles.monthTitle, { color: theme.text }]}>
              {format(currentMonth, 'MMMM yyyy', { locale: ptBR })}
            </Text>
            <TouchableOpacity onPress={nextMonth}>
              <Feather name="chevron-right" size={24} color={theme.text} />
            </TouchableOpacity>
          </View>

          <View style={[styles.calendarGrid, { backgroundColor: theme.card }]}>
            {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, index) => (
              <Text key={index} style={[styles.weekDay, { color: theme.subtext }]}>{day}</Text>
            ))}
            
            {/* Empty slots for start of month */}
            {Array.from({ length: monthStart.getDay() }).map((_, i) => (
               <View key={`empty-${i}`} style={styles.dayCell} />
            ))}

            {daysInMonth.map((date, index) => {
              const completedHabits = getHabitsForDay(date);
              const isToday = isSameDay(date, new Date());
              const hasCompletions = completedHabits.length > 0;
              
              return (
                <View key={index} style={styles.dayCell}>
                  <View style={[
                    styles.dayCircle,
                    isToday && { borderColor: theme.primary, borderWidth: 1 },
                    hasCompletions && { backgroundColor: theme.primary + '15' } // Very light opacity
                  ]}>
                    <Text style={[
                      styles.dayText, 
                      { color: isToday ? theme.primary : theme.text },
                      hasCompletions && { fontWeight: 'bold' }
                    ]}>
                      {format(date, 'd')}
                    </Text>
                    <View style={styles.dotsContainer}>
                      {completedHabits.slice(0, 3).map(h => (
                        <View key={h.id} style={[styles.dot, { backgroundColor: h.color || theme.primary }]} />
                      ))}
                      {completedHabits.length > 3 && (
                        <View style={[styles.dot, { backgroundColor: theme.subtext }]} />
                      )}
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Habits List Link */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Detalhes por Hábito</Text>
          {habits.map(habit => (
            <TouchableOpacity 
              key={habit.id}
              style={[styles.habitRow, { backgroundColor: theme.card }]}
              onPress={() => navigation.navigate('HabitDetail', { habitId: habit.id })}
            >
              <View style={[styles.habitColor, { backgroundColor: habit.color || theme.primary }]} />
              <Text style={[styles.habitName, { color: theme.text }]}>{habit.name}</Text>
              <View style={styles.streakBadge}>
                <Feather name="zap" size={14} color={theme.warning} />
                <Text style={[styles.streakText, { color: theme.subtext }]}>
                  {habit.completedDates.length}
                </Text>
              </View>
              <Feather name="chevron-right" size={20} color={theme.subtext} />
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: Spacing.l,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: Spacing.m,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
  },
  content: {
    paddingBottom: 100,
  },
  statsScroll: {
    paddingHorizontal: Spacing.l,
    marginBottom: Spacing.m,
  },
  statCard: {
    width: width * 0.35,
    padding: Spacing.m,
    borderRadius: BorderRadius.l,
    marginRight: Spacing.m,
    alignItems: 'flex-start',
  },
  iconBox: {
    padding: 8,
    borderRadius: BorderRadius.m,
    marginBottom: Spacing.s,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
  },
  section: {
    paddingHorizontal: Spacing.l,
    marginBottom: Spacing.l,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: Spacing.m,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.m,
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: Spacing.m,
    borderRadius: BorderRadius.l,
  },
  weekDay: {
    width: '14.28%',
    textAlign: 'center',
    marginBottom: Spacing.s,
    fontWeight: '600',
    fontSize: 12,
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayText: {
    fontSize: 14,
  },
  dotsContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 4,
    gap: 2,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  habitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.m,
    borderRadius: BorderRadius.m,
    marginBottom: Spacing.s,
  },
  habitColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: Spacing.m,
  },
  habitName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.05)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: Spacing.s,
    gap: 4,
  },
  streakText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
