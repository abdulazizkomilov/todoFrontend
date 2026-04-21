import { useEffect, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { getTodo, patchTodo, deleteTodo, toggleTodo } from '../api/todoApi';
import ConfirmModal from './ConfirmModal';

export default function TodoDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    fetchTodo();
  }, [id]);

  const fetchTodo = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getTodo(id);
      setTodo(res.data);
      setTitle(res.data.title);
      setDescription(res.data.description);
      if (searchParams.get('edit') === 'true') {
        setEditing(true);
      }
    } catch {
      setError('Todo topilmadi yoki serverga ulanib bo\'lmadi.');
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async () => {
    setSaving(true);
    try {
      const res = await toggleTodo(id);
      setTodo(res.data);
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      const res = await patchTodo(id, { title: title.trim(), description: description.trim() });
      setTodo(res.data);
      setEditing(false);
      navigate(`/todos/${id}`, { replace: true });
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setEditing(false);
    setTitle(todo.title);
    setDescription(todo.description);
    navigate(`/todos/${id}`, { replace: true });
  };

  const handleDelete = async () => {
    setSaving(true);
    setShowConfirm(false);
    try {
      await deleteTodo(id);
      navigate('/');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="container"><p className="info">Yuklanmoqda...</p></div>;
  if (error) return <div className="container"><p className="error">{error}</p></div>;

  return (
    <>
      {showConfirm && (
        <ConfirmModal
          message={`"${todo.title}" ni o'chirasizmi?`}
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}
      <div className="container">
        <button className="back-btn" onClick={() => navigate('/')}>← Orqaga</button>

        <div className="detail-card">
          {editing ? (
            <form onSubmit={handleUpdate} className="detail-form">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="Sarlavha"
                autoFocus
              />
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                placeholder="Tavsif"
              />
              <div className="actions">
                <button type="submit" disabled={saving}>Saqlash</button>
                <button type="button" onClick={handleCancelEdit}>Bekor</button>
              </div>
            </form>
          ) : (
            <>
              <div className="detail-header">
                <h2 className={todo.completed ? 'done' : ''}>{todo.title}</h2>
                <span className={`badge ${todo.completed ? 'badge-done' : 'badge-active'}`}>
                  {todo.completed ? 'Bajarilgan' : 'Aktiv'}
                </span>
              </div>

              {todo.description && (
                <p className="detail-description">{todo.description}</p>
              )}

              <div className="detail-meta">
                <span>Yaratilgan: {new Date(todo.created_at).toLocaleString('uz-UZ')}</span>
                <span>Yangilangan: {new Date(todo.updated_at).toLocaleString('uz-UZ')}</span>
              </div>

              <div className="actions">
                <button onClick={handleToggle} disabled={saving}>
                  {todo.completed ? 'Aktivga o\'tkazish' : 'Bajarildi deb belgilash'}
                </button>
                <button onClick={() => setEditing(true)} disabled={saving}>Tahrirlash</button>
                <button className="delete" onClick={() => setShowConfirm(true)} disabled={saving}>O'chirish</button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
