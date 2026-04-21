import { useState } from 'react';
import { createTodo } from '../api/todoApi';

export default function TodoForm({ onCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    setError('');
    try {
      const res = await createTodo({ title: title.trim(), description: description.trim() });
      onCreated(res.data);
      setTitle('');
      setDescription('');
    } catch (err) {
      setError('Todo yaratishda xatolik yuz berdi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <h2>Yangi Todo</h2>
      {error && <p className="error">{error}</p>}
      <input
        type="text"
        placeholder="Todo sarlavhasi *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Tavsif (ixtiyoriy)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
      />
      <button type="submit" disabled={loading || !title.trim()}>
        {loading ? 'Saqlanmoqda...' : 'Qo\'shish'}
      </button>
    </form>
  );
}
