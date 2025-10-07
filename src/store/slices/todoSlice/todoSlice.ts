// src/app/todoSlice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface Todo {
  id: number;
  text: string;
  isChecked: boolean;
}

interface TodoState {
  items: Todo[];
}

const initialState: TodoState = {
  items: []
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      const newTodo: Todo = {
        id: Date.now(),
        text: action.payload,
        isChecked: false
      };
      state.items.push(newTodo);
    },

    deleteTodo: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(todo => todo.id !== action.payload);
    },

    checkTodo: (state, action: PayloadAction<number>) => {
      const todo = state.items.find(todo => todo.id === action.payload);
      if (todo) {
        todo.isChecked = !todo.isChecked;
      }
    },

    editTodo: (state, action: PayloadAction<{ id: number; text: string }>) => {
      const todo = state.items.find(todo => todo.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text;
      }
    }
  }
});

export const { addTodo, deleteTodo, checkTodo, editTodo } = todoSlice.actions;
export default todoSlice.reducer;