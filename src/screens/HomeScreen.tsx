import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useApp } from '../context/AppContext';
import { HabitItem } from '../components/HabitItem';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Spacing, BorderRadius } from '../constants/theme';
import CelebrationOverlay, { CelebrationRef } from '../components/CelebrationOverlay';

export default function HomeScreen() {
  const { habits, todos, toggleHabit, theme } = useApp();
  const navigation = useNavigation<any>();
  const celebrationRef = useRef<CelebrationRef>(null);

  const pendingTodos = todos.filter(t => !t.completed).length;

  const handleToggleHabit = (id: string, date: string) => {
    toggleHabit(id, date);
    // Logic handles in Context now, but we can animate if completed
    // Since toggleHabit is async/state update, we might need to check logic or just animate
    // For simplicity, animate on every press if target > 1, or just let context handle state
    // We'll trust the Context logic for data, but for animation:
    const habit = habits.find(h => h.id === id);
    if (habit) {
       // Simple heuristic: If it WASN'T fully completed before, assume this click contributes or completes it
       // To be precise, we should check next state, but animation is cheap
       // Let's animate if we are completing the target
       const currentProgress = (habit.dailyProgress || {})[date] || 0;
       const target = habit.dailyTarget || 1;
       if (currentProgress + 1 >= target) {
         celebrationRef.current?.start();
       }
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const todayDate = new Date();

  // Filter habits based on start/end date
  const visibleHabits = habits.filter(h => {
    if (h.startDate && h.startDate.split('T')[0] > today) return false;
    if (h.endDate && h.endDate.split('T')[0] < today) return false;
    return true;
  });

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <CelebrationOverlay ref={celebrationRef} />
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: theme.text }]}>Hoje</Text>
          <Text style={[styles.date, { color: theme.subtext }]}>
            {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
          </Text>
        </View>
        <TouchableOpacity 
          style={[styles.profileButton, { backgroundColor: theme.card }]}
          onPress={() => navigation.navigate('Settings')}
        >
          <Feather name="settings" size={20} color={theme.text} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        contentContainerStyle={styles.content} 
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Meus Hábitos</Text>
          {habits.length === 0 ? (
            <View style={[styles.emptyState, { backgroundColor: theme.card }]}>
              <Feather name="activity" size={48} color={theme.primarySoft} />
              <Text style={[styles.emptyText, { color: theme.subtext }]}>
                Comece criando um novo hábito para acompanhar sua rotina.
              </Text>
              <TouchableOpacity 
                style={[styles.smallButton, { backgroundColor: theme.primarySoft }]}
                onPress={() => navigation.navigate('CreateEdit', { type: 'habit' })}
              >
                <Text style={[styles.smallButtonText, { color: theme.primary }]}>Criar Hábito</Text>
              </TouchableOpacity>
            </View>
          ) : (
            habits.map(habit => (
              <HabitItem 
                key={habit.id} 
                habit={habit} 
                onToggle={toggleHabit}
                theme={theme} 
              />
            ))
          )}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Tarefas Rápidas</Text>
          <TouchableOpacity 
            style={[
              styles.todoCard, 
              { 
                backgroundColor: theme.card, 
                borderColor: theme.border,
                shadowColor: theme.text
              }
            ]}
            onPress={() => navigation.navigate('ToDo')}
            activeOpacity={0.8}
          >
            <View style={[styles.todoIcon, { backgroundColor: theme.primarySoft }]}>
              <Feather name="check-square" size={24} color={theme.primary} />
            </View>
            <View style={styles.todoContent}>
              <Text style={[styles.todoTitle, { color: theme.text }]}>Minhas Tarefas</Text>
              <Text style={[styles.todoSubtitle, { color: theme.subtext }]}>
                {pendingTodos} {pendingTodos === 1 ? 'pendente' : 'pendentes'}
              </Text>
            </View>
            <View style={[styles.arrowIcon, { backgroundColor: theme.secondary }]}>
              <Feather name="chevron-right" size={20} color={theme.subtext} />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <TouchableOpacity 
        style={[styles.fab, { backgroundColor: theme.primary, shadowColor: theme.primary }]}
        onPress={() => navigation.navigate('CreateEdit', { type: 'habit' })}
        activeOpacity={0.8}
      >
        <Feather name="plus" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: Spacing.l,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: Spacing.l,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -1,
  },
  date: {
    fontSize: 15,
    marginTop: 4,
    textTransform: 'capitalize',
    fontWeight: '500',
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  content: {
    paddingHorizontal: Spacing.l,
    paddingBottom: 100,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: Spacing.m,
    letterSpacing: -0.5,
  },
  emptyState: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.l,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: Spacing.m,
    marginBottom: Spacing.l,
    lineHeight: 22,
  },
  smallButton: {
    paddingHorizontal: Spacing.l,
    paddingVertical: Spacing.s,
    borderRadius: BorderRadius.round,
  },
  smallButtonText: {
    fontWeight: '600',
    fontSize: 14,
  },
  todoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.m,
    borderRadius: BorderRadius.l,
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  todoIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.m,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.m,
  },
  todoContent: {
    flex: 1,
  },
  todoTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 2,
  },
  todoSubtitle: {
    fontSize: 14,
  },
  arrowIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
});
