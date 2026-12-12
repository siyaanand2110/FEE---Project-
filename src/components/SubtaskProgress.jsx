import React from 'react';
import './SubtaskManager.css';

/** Compact progress indicator for use on a task card. */
export default function SubtaskProgress({ subtasks = [] }) {
  const items = Array.isArray(subtasks) ? subtasks : [];
  if (items.length === 0) return null;

  const completed = items.filter((item) => item.completed).length;
  const percentage = Math.round((completed / items.length) * 100);

  return (
    <div className="subtask-progress">
      <div className="subtask-progress__meta">
        <span>Subtasks</span>
        <span>{completed}/{items.length}</span>
      </div>
      <div
        className="subtask-manager__progress-track"
        role="progressbar"
        aria-label="Task subtask progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
      >
        <span className="subtask-manager__progress-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
