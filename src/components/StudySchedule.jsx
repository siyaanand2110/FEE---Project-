import StudySessionCard from './StudySessionCard';

export default function StudySchedule({ sessions, progress, isDarkMode, onToggle, onDelete, onEdit, onAddTask, addedTaskIds, onClear }) {
  const completed = sessions.filter((session) => session.completed).length;
  return (
    <section className={`rounded-2xl border p-5 space-y-4 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">Your study timetable</h2>
          <p className="text-sm text-slate-500">{completed} of {sessions.length} sessions completed</p>
        </div>
        <button type="button" onClick={onClear} className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50">Clear schedule</button>
      </div>
      <div>
        <div className="mb-1 flex justify-between text-xs font-semibold"><span>Study progress</span><span>{progress}%</span></div>
        <div className="h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${progress}%` }} /></div>
      </div>
      <div className="space-y-3">
        {sessions.map((session) => (
          <StudySessionCard key={session.id} session={session} isDarkMode={isDarkMode} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} onAddTask={onAddTask} alreadyAdded={addedTaskIds.includes(session.id)} />
        ))}
      </div>
    </section>
  );
}
