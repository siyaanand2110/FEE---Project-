import { useState } from 'react';

export default function StudyPlannerForm({ onGenerate, isDarkMode }) {
  const [subject, setSubject] = useState('');
  const [examDate, setExamDate] = useState('');
  const [hoursPerDay, setHoursPerDay] = useState('2');
  const [sessionMinutes, setSessionMinutes] = useState('45');
  const [topicsText, setTopicsText] = useState('');
  const [error, setError] = useState('');

  const fieldClass = `w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
    isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-800'
  }`;

  function handleSubmit(event) {
    event.preventDefault();
    setError('');
    const topics = topicsText.split('\n').map((topic) => topic.trim()).filter(Boolean);
    try {
      onGenerate({
        subject,
        examDate,
        hoursPerDay: Number(hoursPerDay),
        sessionMinutes: Number(sessionMinutes),
        topics,
      });
    } catch (err) {
      setError(err.message || 'Please check your information.');
    }
  }

  return (
    <form onSubmit={handleSubmit} className={`rounded-2xl border p-5 space-y-4 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
      <div>
        <h2 className="text-lg font-bold">Create your study plan</h2>
        <p className="text-sm text-slate-500 mt-1">Enter your exam details and topics to build a timetable.</p>
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-semibold">Subject name</span>
        <input className={fieldClass} value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="e.g. Database Management Systems" required maxLength={80} />
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm font-semibold">Exam date</span>
        <input className={fieldClass} type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} min={new Date().toLocaleDateString('en-CA')} required />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold">Study hours per day</span>
          <input className={fieldClass} type="number" min="0.5" max="16" step="0.5" value={hoursPerDay} onChange={(e) => setHoursPerDay(e.target.value)} required />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold">Session duration (minutes)</span>
          <select className={fieldClass} value={sessionMinutes} onChange={(e) => setSessionMinutes(e.target.value)}>
            <option value="25">25 minutes</option>
            <option value="45">45 minutes</option>
            <option value="60">60 minutes</option>
            <option value="90">90 minutes</option>
            <option value="120">120 minutes</option>
          </select>
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-semibold">Topics / chapters</span>
        <textarea className={`${fieldClass} min-h-32 resize-y`} value={topicsText} onChange={(e) => setTopicsText(e.target.value)} placeholder={'Enter one topic per line\nIntroduction\nNormalization\nSQL Queries'} required />
        <span className="text-xs text-slate-500">Enter one topic per line.</span>
      </label>

      {error && <p role="alert" className="text-sm text-red-500">{error}</p>}
      <button type="submit" className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">Generate Study Schedule</button>
    </form>
  );
}
