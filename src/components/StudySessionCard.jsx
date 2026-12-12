import { useState } from 'react';

export default function StudySessionCard({ session, isDarkMode, onToggle, onDelete, onEdit, onAddTask, alreadyAdded }) {
  const [editing, setEditing] = useState(false);
  const [topic, setTopic] = useState(session.topic);
  const panel = isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200';

  function saveEdit() {
    if (topic.trim()) onEdit(session.id, { topic: topic.trim() });
    setEditing(false);
  }

  return (
    <article className={`rounded-xl border p-4 ${panel} ${session.completed ? 'opacity-70' : ''}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${session.type === 'Revision' ? 'bg-violet-100 text-violet-700' : 'bg-blue-100 text-blue-700'}`}>{session.type}</span>
            <span className="text-xs text-slate-500">{session.date} · {session.startTime}–{session.endTime}</span>
          </div>
          {editing ? (
            <div className="flex flex-wrap gap-2">
              <input className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm text-slate-900" value={topic} onChange={(e) => setTopic(e.target.value)} />
              <button type="button" onClick={saveEdit} className="text-sm font-semibold text-blue-600">Save</button>
              <button type="button" onClick={() => { setTopic(session.topic); setEditing(false); }} className="text-sm text-slate-500">Cancel</button>
            </div>
          ) : (
            <h3 className={`font-semibold ${session.completed ? 'line-through' : ''}`}>{session.topic}</h3>
          )}
          <p className="mt-1 text-xs text-slate-500">{session.subject} · {session.duration} minutes · {session.priority} priority</p>
          {session.explanation && <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{session.explanation}</p>}
        </div>
        <label className="flex items-center gap-2 text-xs font-medium">
          <input type="checkbox" checked={session.completed} onChange={() => onToggle(session.id)} /> Completed
        </label>
      </div>
      <div className="mt-3 flex flex-wrap gap-3 border-t border-slate-200/70 pt-3 text-xs font-semibold dark:border-slate-700">
        <button type="button" onClick={() => setEditing(true)} className="text-blue-600 hover:underline">Edit topic</button>
        <button type="button" onClick={() => onDelete(session.id)} className="text-red-600 hover:underline">Delete</button>
        <button type="button" disabled={alreadyAdded} onClick={() => onAddTask(session)} className="text-emerald-600 hover:underline disabled:cursor-not-allowed disabled:opacity-50">{alreadyAdded ? 'Added to My Tasks' : 'Add to My Tasks'}</button>
      </div>
    </article>
  );
}
