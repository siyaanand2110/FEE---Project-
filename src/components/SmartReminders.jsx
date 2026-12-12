
import { useMemo, useState } from 'react';
import { getTaskReminders } from '../utils/reminderUtils';
import ReminderCard from './ReminderCard';

export default function SmartReminders({
  tasks = [],
  onToggleComplete,
  isDarkMode = false,
}) {
  const [readIds, setReadIds] = useState([]);

  const reminders = useMemo(
    () => getTaskReminders(tasks),
    [tasks]
  );

  const unreadCount = reminders.filter(
    (task) => !readIds.includes(task.id)
  ).length;

  const markAsRead = (id) => {
    setReadIds((previous) =>
      previous.includes(id) ? previous : [...previous, id]
    );
  };

  const markAllAsRead = () => {
    setReadIds(reminders.map((task) => task.id));
  };

  const groupedReminders = [
    {
      title: 'Overdue Tasks',
      status: 'overdue',
      icon: '⚠️',
    },
    {
      title: 'Due Today',
      status: 'today',
      icon: '📅',
    },
    {
      title: 'Upcoming Deadlines',
      status: 'upcoming',
      icon: '🔔',
    },
  ];

  return (
    <section className={`rounded-2xl border p-5 ${
      isDarkMode
        ? 'bg-slate-900 border-slate-800 text-white'
        : 'bg-white border-slate-200 text-slate-800'
    }`}>
      <div className="flex items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-lg font-bold">
            🔔 Smart Reminders
          </h2>
          <p className="text-sm text-slate-500">
            Stay updated with your deadlines.
          </p>
        </div>

        <span className="rounded-full bg-blue-100 text-blue-700 px-3 py-1 text-sm font-semibold">
          {unreadCount} unread
        </span>
      </div>

      {reminders.length > 0 && (
        <button
          onClick={markAllAsRead}
          className="text-sm text-blue-600 hover:underline mb-4"
        >
          Mark all as read
        </button>
      )}

      {reminders.length === 0 ? (
        <div className="text-center py-8">
          <span className="text-4xl">🎉</span>
          <p className="font-semibold mt-3">
            You're all caught up!
          </p>
          <p className="text-sm text-slate-500">
            No upcoming or overdue tasks.
          </p>
        </div>
      ) : (
        groupedReminders.map((group) => {
          const groupTasks = reminders.filter(
            (task) => task.reminderStatus === group.status
          );

          if (groupTasks.length === 0) return null;

          return (
            <div key={group.status} className="mb-5">
              <h3 className="font-semibold text-sm mb-3">
                {group.icon} {group.title}
              </h3>

              {groupTasks.map((task) => (
                <div key={task.id}>
                  <ReminderCard
                    task={task}
                    onMarkComplete={onToggleComplete}
                  />

                  <button
                    onClick={() => markAsRead(task.id)}
                    disabled={readIds.includes(task.id)}
                    className="text-xs text-blue-600 mb-3 disabled:text-slate-400"
                  >
                    {readIds.includes(task.id)
                      ? '✓ Read'
                      : 'Mark as read'}
                  </button>
                </div>
              ))}
            </div>
          );
        })
      )}
    </section>
  );
}
