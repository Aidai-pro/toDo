import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [
    { 
      id: 1, 
      title: "Изучить Redux", 
      completed: false,
      likes: 0,
      liked: false,
      favorite: false,
      ratings: []
    },
    { 
      id: 2, 
      title: "Сделать Todo", 
      completed: false,
      likes: 0,
      liked: false,
      favorite: false,
      ratings: []
    }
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
        completed: false,
        likes: 0,
        liked: false,
        favorite: false,
        ratings: []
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
    },
    like: (state, action) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) {
        if (todo.liked) {
          todo.likes -= 1;
          todo.liked = false;
        } else {
          todo.likes += 1;
          todo.liked = true;
        }
      }
    },
    toggleFavorite: (state, action) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) {
        todo.favorite = !todo.favorite;
      }
    },
    addRating: (state, action) => {
      const todo = state.items.find(t => t.id === action.payload.id);
      if (todo) {
        todo.ratings.push(action.payload.rating);
      }
    }
  }
});

export const { 
  add, toggle, update, remove, detail, clearDetail,
  like, toggleFavorite, addRating
} = todosSlice.actions;

export default todosSlice.reducer;