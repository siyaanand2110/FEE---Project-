
const REMINDER_STYLES = {
  overdue: {
    label: 'Overdue',
    color: '#dc2626',
    background: '#fee2e2',
    icon: '⚠️',
  },
  today: {
    label: 'Due Today',
    color: '#b45309',
    background: '#fef3c7',
    icon: '📅',
  },
  upcoming: {
    label: 'Due Soon',
    color: '#2563eb',
    background: '#dbeafe',
    icon: '🔔',
  },
};

export default function ReminderCard({ task, onMarkComplete }) {
  const style = REMINDER_STYLES[task.reminderStatus];

  if (!style) return null;

  return (
    <div
      style={{
        padding: '12px',
        marginBottom: '10px',
        borderRadius: '10px',
        background: style.background,
        borderLeft: `4px solid ${style.color}`,
        color: '#1f2937',
      }}
    >
      <div style={{ fontWeight: 'bold', color: style.color }}>
        {style.icon} {style.label}
      </div>

      <div style={{ margin: '6px 0' }}>
        {task.title}
      </div>

      {task.dueDate && (
        <small>Due date: {task.dueDate}</small>
      )}

      {onMarkComplete && (
        <div>
          <button
            onClick={() => onMarkComplete(task.id)}
            style={{ marginTop: '8px', cursor: 'pointer' }}
          >
            Mark Complete
          </button>
        </div>
      )}
    </div>
  );
}
