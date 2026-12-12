import React, { useMemo, useState } from 'react';
import './SubtaskManager.css';

/**
 * Reusable subtask CRUD component.
 *
 * Props:
 * - subtasks: array stored on the parent task
 * - onChange(nextSubtasks): parent callback that saves the changed array
 * - title: optional section heading
 */
export default function SubtaskManager({
  subtasks = [],
  onChange,
  title = 'Subtasks',
}) {
  const [newTitle, setNewTitle] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [error, setError] = useState('');

  const safeSubtasks = Array.isArray(subtasks) ? subtasks : [];
  const completedCount = useMemo(
    () => safeSubtasks.filter((item) => item.completed).length,
    [safeSubtasks]
  );
  const progress = safeSubtasks.length
    ? Math.round((completedCount / safeSubtasks.length) * 100)
    : 0;

  function commit(nextSubtasks) {
    
    if (typeof onChange !== 'function') {
      setError('Subtask saving is not connected. Ask the parent task to provide an onChange handler.');
      return;
    }
    onChange(nextSubtasks);
    setError('');
  }

  function addSubtask(event) {
    event.preventDefault();
    const cleanTitle = newTitle.trim();
    if (!cleanTitle) {
      setError('Please enter a subtask name.');
      return;
    }
    if (cleanTitle.length > 100) {
      setError('Subtask names must be 100 characters or fewer.');
      return;
    }

    const item = {
      id: globalThis.crypto?.randomUUID?.() || `subtask-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      title: cleanTitle,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    commit([...safeSubtasks, item]);
    setNewTitle('');
  }

  function toggleSubtask(id) {
    commit(safeSubtasks.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  }

  function deleteSubtask(id) {
    commit(safeSubtasks.filter((item) => item.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditingTitle('');
    }
  }

  function beginEdit(item) {
    setEditingId(item.id);
    setEditingTitle(item.title);
    setError('');
  }

  function saveEdit(event) {
    event.preventDefault();
    const cleanTitle = editingTitle.trim();
    if (!cleanTitle) {
      setError('Subtask name cannot be empty.');
      return;
    }
    if (cleanTitle.length > 100) {
      setError('Subtask names must be 100 characters or fewer.');
      return;
    }
    commit(safeSubtasks.map((item) =>
      item.id === editingId ? { ...item, title: cleanTitle } : item
    ));
    setEditingId(null);
    setEditingTitle('');
  }

  return (
    <section className="subtask-manager" aria-label={title}>
      <div className="subtask-manager__header">
        <div>
          <h3 className="subtask-manager__title">{title}</h3>
          <p className="subtask-manager__count">
            {completedCount} of {safeSubtasks.length} completed
          </p>
        </div>
        <span className="subtask-manager__percentage">{progress}%</span>
      </div>

      <div
        className="subtask-manager__progress-track"
        role="progressbar"
        aria-label="Subtask completion"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <span
          className="subtask-manager__progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <form className="subtask-manager__add" onSubmit={addSubtask}>
        <label className="subtask-manager__sr-only" htmlFor="new-subtask-title">
          New subtask
        </label>
        <input
          id="new-subtask-title"
          type="text"
          value={newTitle}
          onChange={(event) => setNewTitle(event.target.value)}
          placeholder="Add a subtask..."
          maxLength={100}
        />
        <button type="submit" className="subtask-manager__button subtask-manager__button--primary">
          Add
        </button>
      </form>

      {error && <p className="subtask-manager__error" role="alert">{error}</p>}

      {safeSubtasks.length === 0 ? (
        <p className="subtask-manager__empty">
          No subtasks yet. Break this task into smaller steps.
        </p>
      ) : (
        <ul className="subtask-manager__list">
          {safeSubtasks.map((item) => (
            <li className="subtask-manager__item" key={item.id}>
              {editingId === item.id ? (
                <form className="subtask-manager__edit" onSubmit={saveEdit}>
                  <input
                    type="text"
                    value={editingTitle}
                    onChange={(event) => setEditingTitle(event.target.value)}
                    maxLength={100}
                    autoFocus
                    aria-label="Edit subtask name"
                  />
                  <button type="submit" className="subtask-manager__text-button">Save</button>
                  <button
                    type="button"
                    className="subtask-manager__text-button subtask-manager__text-button--muted"
                    onClick={() => { setEditingId(null); setEditingTitle(''); setError(''); }}
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <>
                  <label className="subtask-manager__label">
                    <input
                      type="checkbox"
                      checked={Boolean(item.completed)}
                      onChange={() => toggleSubtask(item.id)}
                    />
                    <span className={item.completed ? 'is-completed' : ''}>{item.title}</span>
                  </label>
                  <div className="subtask-manager__actions">
                    <button
                      type="button"
                      className="subtask-manager__text-button"
                      onClick={() => beginEdit(item)}
                      aria-label={`Edit ${item.title}`}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="subtask-manager__text-button subtask-manager__text-button--danger"
                      onClick={() => deleteSubtask(item.id)}
                      aria-label={`Delete ${item.title}`}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
