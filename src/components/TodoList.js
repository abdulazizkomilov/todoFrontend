import { useEffect, useState } from 'react';
import { getTodos } from '../api/todoApi';
import TodoItem from './TodoItem';
import TodoForm from './TodoForm';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all'); // all | active | completed

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getTodos();
      setTodos(res.data);
    } catch {
      setError('Backend API ga ulanib bo\'lmadi. Backend ishga tushirilganini tekshiring.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreated = (newTodo) => {
    setTodos((prev) => [newTodo, ...prev]);
  };

  const handleToggle = (updatedTodo) => {
    setTodos((prev) => prev.map((t) => (t.id === updatedTodo.id ? updatedTodo : t)));
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return (
    <div className="container">
      <h1>Todo App</h1>

      <TodoForm onCreated={handleCreated} />

      <div className="filters">
        {['all', 'active', 'completed'].map((f) => (
          <button
            key={f}
            className={filter === f ? 'active' : ''}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'Barchasi' : f === 'active' ? 'Aktiv' : 'Bajarilgan'}
          </button>
        ))}
      </div>

      {loading && <p className="info">Yuklanmoqda...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <>
          <p className="count">
            Jami: {todos.length} | Bajarilgan: {todos.filter((t) => t.completed).length}
          </p>
          {filtered.length === 0 ? (
            <p className="info">Todo topilmadi.</p>
          ) : (
            <ul className="todo-list">
              {filtered.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                />
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
