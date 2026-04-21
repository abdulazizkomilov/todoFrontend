import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { deleteTodo, toggleTodo } from '../api/todoApi';
import ConfirmModal from './ConfirmModal';

export default function TodoItem({ todo, onToggle, onDelete }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    try {
      const res = await toggleTodo(todo.id);
      onToggle(res.data);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    setShowConfirm(false);
    try {
      await deleteTodo(todo.id);
      onDelete(todo.id);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {showConfirm && (
        <ConfirmModal
          message={`"${todo.title}" ni o'chirasizmi?`}
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}
      <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
        <div className="todo-content">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
            disabled={loading}
          />
          <div className="todo-text">
            <Link to={`/todos/${todo.id}`} className="todo-link">
              <strong>{todo.title}</strong>
            </Link>
            {todo.description && <p>{todo.description}</p>}
          </div>
        </div>
        <div className="actions">
          <button
            onClick={() => navigate(`/todos/${todo.id}?edit=true`)}
            disabled={loading}
          >
            Tahrirlash
          </button>
          <button className="delete" onClick={() => setShowConfirm(true)} disabled={loading}>
            O'chirish
          </button>
        </div>
      </li>
    </>
  );
}
