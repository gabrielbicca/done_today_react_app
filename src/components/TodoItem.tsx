import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Todo } from '../types';
import { Colors, Spacing, BorderRadius } from '../constants/theme';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  theme: typeof Colors.light;
}

export const TodoItem = ({ todo, onToggle, onDelete, theme }: TodoItemProps) => {
  return (
    <View style={[
      styles.container,
      { 
        backgroundColor: theme.card, 
        borderColor: theme.border,
        shadowColor: theme.text
      }
    ]}>
      <TouchableOpacity 
        style={styles.content} 
        onPress={() => onToggle(todo.id)}
        activeOpacity={0.7}
      >
        <View style={[
          styles.checkbox,
          { borderColor: todo.completed ? theme.primary : theme.border },
          todo.completed && { backgroundColor: theme.primary }
        ]}>
          {todo.completed && <Feather name="check" size={12} color="#FFFFFF" />}
        </View>
        <Text style={[
          styles.text, 
          { color: theme.text },
          todo.completed && { textDecorationLine: 'line-through', color: theme.subtext }
        ]}>
          {todo.text}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        onPress={() => onDelete(todo.id)} 
        style={styles.deleteBtn}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Feather name="trash-2" size={18} color={theme.subtext} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.m,
    borderRadius: BorderRadius.m,
    borderWidth: 1,
    marginBottom: Spacing.s,
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    marginRight: Spacing.m,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
  },
  deleteBtn: {
    padding: Spacing.xs,
    marginLeft: Spacing.s,
  },
});
