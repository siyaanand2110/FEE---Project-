import { useMemo, useState } from 'react';
import StudyPlannerForm from './StudyPlannerForm';
import StudySchedule from './StudySchedule';
import StudyResources from './StudyResources';
import useStudyPlanner from '../hooks/useStudyPlanner';
import { generateStudySchedule, getScheduleProgress } from '../utils/studyPlannerUtils';

export default function AIStudyPlanner({ isDarkMode = false, tasks = [], onAddTask, onBack }) {
  const { sessions, replaceSessions, updateSession, deleteSession } = useStudyPlanner();
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState(sessions[0]?.subject || '');

  const progress = useMemo(() => getScheduleProgress(sessions), [sessions]);

  function handleGenerate(formData) {
    const generated = generateStudySchedule(formData);
    replaceSessions(generated);
    setSubject(formData.subject.trim());
    setMessage('Your study timetable has been generated. Review the sessions and add the ones you want to My Tasks.');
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

        <div className="study-planner-notice rounded-xl border px-4 py-3 text-sm">
          This version uses a transparent rule-based algorithm to distribute topics and revision sessions. It does not call an AI model.
        </div>

        {message && <p role="status" className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">{message}</p>}

        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <StudyPlannerForm onGenerate={handleGenerate} isDarkMode={isDarkMode} />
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
