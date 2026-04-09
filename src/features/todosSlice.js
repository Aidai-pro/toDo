import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [
    { id: 1, title: "Изучить материал", completed: false },
    { id: 2, title: "Сделать Todo", completed: false }
  ],
  selected: null
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    add: (state, action) => {
      state.items.push({
        id: Date.now(),
        title: action.payload,
        completed: false
      });
    },
    toggle: (state, action) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    update: (state, action) => {
      const todo = state.items.find(t => t.id === action.payload.id);
      if (todo) todo.title = action.payload.title;
    },
    remove: (state, action) => {
      state.items = state.items.filter(t => t.id !== action.payload);
    },
    detail: (state, action) => {
      state.selected = state.items.find(t => t.id === action.payload);
    },
    clearDetail: (state) => {
      state.selected = null;
    }
  }
});

export const { add, toggle, update, remove, detail, clearDetail } = todosSlice.actions;
export default todosSlice.reducer;