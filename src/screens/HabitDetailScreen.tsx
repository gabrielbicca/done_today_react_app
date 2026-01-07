import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Platform } from 'react-native';
import { useApp } from '../context/AppContext';
import { Feather } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Spacing, BorderRadius } from '../constants/theme';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, subMonths, addMonths } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const { width } = Dimensions.get('window');

export default function HabitDetailScreen() {
  const { habits, theme } = useApp();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { habitId } = route.params;
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const habit = habits.find(h => h.id === habitId);

  if (!habit) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background, justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: theme.subtext }}>Hábito não encontrado</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 16 }}>
          <Text style={{ color: theme.primary }}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Stats for this habit
  const totalCompleted = habit.completedDates.length;
  const totalTime = habit.duration ? totalCompleted * habit.duration : 0;
  
  // Calendar Logic
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>{habit.name}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('CreateEdit', { type: 'habit', id: habit.id })} style={styles.editButton}>
          <Feather name="edit-2" size={20} color={theme.text} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Top Summary */}
        <View style={styles.summaryRow}>
          <View style={[styles.summaryCard, { backgroundColor: theme.card }]}>
            <Text style={[styles.summaryValue, { color: theme.primary }]}>{totalCompleted}</Text>
            <Text style={[styles.summaryLabel, { color: theme.subtext }]}>Dias Concluídos</Text>
          </View>
          {habit.duration && (
            <View style={[styles.summaryCard, { backgroundColor: theme.card, marginLeft: Spacing.m }]}>
              <Text style={[styles.summaryValue, { color: theme.accent.orange }]}>{totalTime}m</Text>
              <Text style={[styles.summaryLabel, { color: theme.subtext }]}>Tempo Total</Text>
            </View>
          )}
        </View>

        {/* Calendar */}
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
            
            {Array.from({ length: monthStart.getDay() }).map((_, i) => (
               <View key={`empty-${i}`} style={styles.dayCell} />
            ))}

            {daysInMonth.map((date, index) => {
              const dateStr = date.toISOString().split('T')[0];
              const isCompleted = habit.completedDates.includes(dateStr);
              const isToday = isSameDay(date, new Date());
              
              return (
                <View key={index} style={styles.dayCell}>
                  <View style={[
                    styles.dayCircle,
                    isToday && { borderColor: theme.primary, borderWidth: 1 },
                    isCompleted && { backgroundColor: habit.color || theme.primary }
                  ]}>
                    <Text style={[
                      styles.dayText, 
                      { color: isCompleted ? '#FFF' : theme.text },
                      isCompleted && { fontWeight: 'bold' }
                    ]}>
                      {format(date, 'd')}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 4,
  },
  editButton: {
    padding: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: Spacing.m,
  },
  content: {
    paddingHorizontal: Spacing.l,
    paddingBottom: 40,
  },
  summaryRow: {
    flexDirection: 'row',
    marginTop: Spacing.m,
  },
  summaryCard: {
    flex: 1,
    padding: Spacing.l,
    borderRadius: BorderRadius.l,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryValue: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 14,
  },
  section: {
    marginBottom: Spacing.l,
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
});
