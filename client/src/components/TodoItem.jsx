import React, { useState } from 'react';
import './TodoItem.css';

const TodoItem = ({ todo, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleToggle = () => {
    onUpdate(todo._id, { completed: !todo.completed });
  };

  const handleEdit = () => {
    if (editTitle.trim()) {
      onUpdate(todo._id, { title: editTitle });
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    onDelete(todo._id);
  };

  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        className="todo-checkbox"
      />
      {isEditing ? (
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onBlur={handleEdit}
          onKeyPress={(e) => e.key === 'Enter' && handleEdit()}
          autoFocus
          className="todo-edit-input"
        />
      ) : (
        <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
          {todo.title}
        </span>
      )}
      <button
        onClick={() => setIsEditing(!isEditing)}
        className="edit-btn"
        disabled={todo.completed}
      >
        Edit
      </button>
      <button onClick={handleDelete} className="delete-btn">
        Delete
      </button>
    </div>
  );
};

export default TodoItem;