import React, { useRef } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Platform } from 'react-native';
import { useApp } from '../context/AppContext';
import { TodoItem } from '../components/TodoItem';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Spacing, BorderRadius } from '../constants/theme';
import CelebrationOverlay, { CelebrationRef } from '../components/CelebrationOverlay';

export default function TodoScreen() {
  const { todos, toggleTodo, deleteTodo, theme } = useApp();
  const navigation = useNavigation<any>();
  const celebrationRef = useRef<CelebrationRef>(null);

  const handleToggleTodo = (id: string) => {
    toggleTodo(id);
    const todo = todos.find(t => t.id === id);
    if (todo && !todo.completed) {
      celebrationRef.current?.start();
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <CelebrationOverlay ref={celebrationRef} />
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Tarefas</Text>
        <TouchableOpacity 
          style={[styles.addButton, { backgroundColor: theme.primarySoft }]}
          onPress={() => navigation.navigate('CreateEdit', { type: 'todo' })}
        >
          <Feather name="plus" size={24} color={theme.primary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TodoItem 
            todo={item} 
            onToggle={toggleTodo} 
            onDelete={deleteTodo} 
            theme={theme} 
          />
        )}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="list" size={64} color={theme.border} />
            <Text style={[styles.emptyText, { color: theme.subtext }]}>
              Nenhuma tarefa pendente.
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
