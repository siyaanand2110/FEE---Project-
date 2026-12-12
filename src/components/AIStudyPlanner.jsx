import { useMemo, useState } from 'react';
import StudyPlannerForm from './StudyPlannerForm';
import StudySchedule from './StudySchedule';
import StudyResources from './StudyResources';
import useStudyPlanner from '../hooks/useStudyPlanner';
import { getScheduleProgress } from '../utils/studyPlannerUtils';

export default function AIStudyPlanner({ isDarkMode = false, tasks = [], onAddTask, onBack }) {
  const { sessions, replaceSessions, updateSession, deleteSession } = useStudyPlanner();
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState(sessions[0]?.subject || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const progress = useMemo(() => getScheduleProgress(sessions), [sessions]);

  async function handleGenerate(formData) {
    setLoading(true); setError(''); setMessage('');
    try {
      const response = await fetch('/api/study-planner/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
      const rawBody = await response.text();
      let result;
      try { result = rawBody ? JSON.parse(rawBody) : null; }
      catch { throw new Error(`The planner server returned an invalid response (HTTP ${response.status}).`); }
      if (!result || typeof result !== 'object') throw new Error(`The planner server returned an empty response (HTTP ${response.status}).`);
      if (!response.ok || result.success !== true) throw new Error(result.message || `Timetable generation failed (HTTP ${response.status}).`);
      if (!Array.isArray(result.data?.sessions) || !result.data.sessions.length) throw new Error('The planner server returned no timetable sessions.');
      replaceSessions(result.data.sessions);
      setSubject(formData.subjects.map((item) => item.name).join(', '));
      setMessage('AI-generated timetable ready. Review sessions and add the ones you want to My Tasks.');
    } catch (err) { setError(err.message || 'Could not reach the AI planner. Ensure the backend is running.'); }
    finally { setLoading(false); }
  }

  function handleAddTask(session) {
    if (typeof onAddTask !== 'function') {
      setMessage('Task manager connection is not available yet.');
      return;
    }
    const taskTitle = `Study: ${session.topic}`;
    const duplicate = tasks.some((task) =>
      task.title === taskTitle && task.dueDate === session.date && task.category === 'Exam'
    );
    if (duplicate) {
      setMessage('This study session is already in My Tasks.');
      return;
    }
    onAddTask({
      title: taskTitle,
      priority: session.type === 'Revision' ? 'High' : 'Medium',
      category: 'Exam',
      dueDate: session.date,
    });
    setMessage('Study session added to My Tasks.');
  }

  function handleClear() {
    replaceSessions([]);
    setSubject('');
    setMessage('Study schedule cleared.');
  }

  return (
    <div className={`min-h-screen px-4 py-6 sm:py-8 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      <div className="study-planner-container mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-blue-600">STUDENT PRODUCTIVITY</p>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">AI Study Planner</h1>
            <p className="mt-1 text-sm text-slate-500">Create a practical study timetable around your exam date.</p>
          </div>
          {onBack && <button type="button" onClick={onBack} className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">Back to Planner</button>}
        </header>

        {sessions.length > 0 && <div className="rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 text-sm font-semibold text-violet-800 dark:border-violet-900 dark:bg-violet-950/40 dark:text-violet-200">✦ Gemini AI generated timetable</div>}

        {message && <p role="status" className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">{message}</p>}
        {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">{error}</p>}

        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <StudyPlannerForm onGenerate={handleGenerate} isDarkMode={isDarkMode} loading={loading} />
          <div className="study-planner-schedule-column h-full">
            {sessions.length > 0 ? (
              <StudySchedule
                sessions={sessions}
                progress={progress}
                isDarkMode={isDarkMode}
                onToggle={(id) => updateSession(id, { completed: !sessions.find((item) => item.id === id)?.completed })}
                onDelete={deleteSession}
                onEdit={updateSession}
                onAddTask={handleAddTask}
                addedTaskIds={sessions.filter((session) => tasks.some((task) => task.title === `Study: ${session.topic}` && task.dueDate === session.date && task.category === 'Exam')).map((session) => session.id)}
                onClear={handleClear}
              />
            ) : (
              <div className={`rounded-2xl border border-dashed p-8 text-center ${isDarkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-300 bg-white'}`}>
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-xl text-blue-700">✎</div>
                <h2 className="font-bold">Your timetable will appear here</h2>
                <p className="mt-1 text-sm text-slate-500">Fill in your subject, exam date and topics to get started.</p>
              </div>
            )}
          </div>
        </div>

        <StudyResources subject={subject} isDarkMode={isDarkMode} />
      </div>
    </div>
  );
}
