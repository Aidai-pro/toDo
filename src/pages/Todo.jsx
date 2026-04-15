import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { 
  add, toggle, update, remove, detail, clearDetail,
  like, toggleFavorite, addRating
} from "../features/todosSlice";
import "./Todo.css";

const Todo = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, selected } = useSelector(state => state.todos);
  const [newTitle, setNewTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [ratingValue, setRatingValue] = useState({});

  const handleAdd = () => {
    if (newTitle.trim()) {
      dispatch(add(newTitle));
      setNewTitle("");
    }
  };

  const handleEdit = (id, title) => {
    setEditId(id);
    setEditTitle(title);
  };

  const handleSave = () => {
    dispatch(update({ id: editId, title: editTitle }));
    setEditId(null);
  };

  // Подсчет средней оценки
  const getAverageRating = (ratings) => {
    if (ratings.length === 0) return 0;
    const sum = ratings.reduce((a, b) => a + b, 0);
    return (sum / ratings.length).toFixed(1);
  };

  const handleAddRating = (id) => {
    const rating = parseInt(ratingValue[id]);
    if (rating >= 1 && rating <= 5) {
      dispatch(addRating({ id, rating }));
      setRatingValue({ ...ratingValue, [id]: "" });
    } else {
      alert("Оценка должна быть от 1 до 5");
    }
  };

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h2>📋 Todo List</h2>
        <button className="back-button" onClick={() => navigate("/")}>
          ← На главную
        </button>
      </div>

      <div className="todo-input-group">
        <input
          className="todo-input"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Новая задача..."
          onKeyPress={(e) => e.key === "Enter" && handleAdd()}
        />
        <button className="todo-add-btn" onClick={handleAdd}>
          Добавить
        </button>
      </div>

      <h3>Мои задачи:</h3>
      <div className="todo-list">
        {items.map(todo => (
          <div key={todo.id} className="todo-card">
            <div className="todo-item">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch(toggle(todo.id))}
                className="todo-checkbox"
              />

              {editId === todo.id ? (
                <>
                  <input
                    className="todo-edit-input"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                  />
                  <button className="todo-btn" onClick={handleSave}>💾</button>
                  <button className="todo-btn" onClick={() => setEditId(null)}>❌</button>
                </>
              ) : (
                <>
                  <span className={`todo-title ${todo.completed ? "completed" : ""}`}>
                    {todo.title}
                  </span>
                  <button className="todo-btn" onClick={() => handleEdit(todo.id, todo.title)}>✏️</button>
                  <button className="todo-btn" onClick={() => dispatch(remove(todo.id))}>🗑️</button>
                  <button className="todo-btn" onClick={() => dispatch(detail(todo.id))}>🔍</button>
                </>
              )}
            </div>

            
            <div className="todo-actions">
              
              <button 
                className={`like-btn ${todo.liked ? "liked" : ""}`}
                onClick={() => dispatch(like(todo.id))}
              >
                ❤️ {todo.likes}
              </button>

             
              <button 
                className={`favorite-btn ${todo.favorite ? "favorited" : ""}`}
                onClick={() => dispatch(toggleFavorite(todo.id))}
              >
                ⭐ {todo.favorite ? "В избранном" : "В избранное"}
              </button>

              
              <div className="rating-section">
                <input
                  type="number"
                  min="1"
                  max="5"
                  step="1"
                  className="rating-input"
                  value={ratingValue[todo.id] || ""}
                  onChange={(e) => setRatingValue({ ...ratingValue, [todo.id]: e.target.value })}
                  placeholder="Оценка 1-5"
                />
                <button 
                  className="rating-btn"
                  onClick={() => handleAddRating(todo.id)}
                >
                  Оценить
                </button>
                
                
                {todo.ratings.length > 0 && (
                  <span className="average-rating">
                    ⭐ {getAverageRating(todo.ratings)} ({todo.ratings.length} оценок)
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="todo-detail">
          <h3> Детали задачи</h3>
          <p><strong>ID:</strong> {selected.id}</p>
          <p><strong>Название:</strong> {selected.title}</p>
          <p><strong>Статус:</strong> {selected.completed ? "✅ Выполнено" : "⏳ Не выполнено"}</p>
          <p><strong>Лайки:</strong> ❤️ {selected.likes}</p>
          <p><strong>В избранном:</strong> {selected.favorite ? "⭐ Да" : "☆ Нет"}</p>
          <p><strong>Средняя оценка:</strong> ⭐ {getAverageRating(selected.ratings)}</p>
          <p><strong>Количество оценок:</strong> {selected.ratings.length}</p>
          <button className="close-detail" onClick={() => dispatch(clearDetail())}>
            Закрыть
          </button>
        </div>
      )}
    </div>
  );
};

export default Todo;