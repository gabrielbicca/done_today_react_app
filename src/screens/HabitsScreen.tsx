import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Platform } from 'react-native';
import { useApp } from '../context/AppContext';
import { HabitItem } from '../components/HabitItem';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Spacing, BorderRadius } from '../constants/theme';

export default function HabitsScreen() {
  const { habits, toggleHabit, theme } = useApp();
  const navigation = useNavigation<any>();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Hábitos</Text>
        <TouchableOpacity 
          style={[styles.addButton, { backgroundColor: theme.primarySoft }]}
          onPress={() => navigation.navigate('CreateEdit', { type: 'habit' })}
        >
          <Feather name="plus" size={24} color={theme.primary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={habits}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <HabitItem habit={item} onToggle={toggleHabit} theme={theme} />
        )}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="check-circle" size={64} color={theme.border} />
            <Text style={[styles.emptyText, { color: theme.subtext }]}>
              Você ainda não tem hábitos criados.
            </Text>
          </View>
        }
      />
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
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    paddingHorizontal: Spacing.l,
    paddingBottom: 100,
    paddingTop: Spacing.s,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    opacity: 0.7,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: Spacing.m,
    fontSize: 16,
  },
});
