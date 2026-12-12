function toDateOnly(value) {
  if (!value) return null;
  // Parse YYYY-MM-DD as a local date to avoid timezone shifts.
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
      ? date
      : null;
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  date.setHours(0, 0, 0, 0);
  return date;
}

function startOfToday(now = new Date()) {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  return today;
}

export function getTaskDueDate(task) {
  return task?.dueDate || task?.date || task?.deadline || '';
}

export function getTaskActivityDate(task) {
  // Activity tracks when work was done or entered, not when it is due.
  // Older tasks may not have completion metadata, so use their creation date
  // and then their due date as a safe fallback.
  return [task?.completedAt, task?.createdAt, task?.dueDate, task?.date, task?.deadline]
    .find((value) => value && toDateOnly(value)) || '';
}

export function getTaskActivityEvents(task) {
  const events = [];
  const createdAt = toDateOnly(task?.createdAt);
  const completedAt = toDateOnly(task?.completedAt);
  if (createdAt) events.push({ date: createdAt, type: 'created' });
  if (completedAt) events.push({ date: completedAt, type: 'completed' });
  if (events.length === 0) {
    const fallback = toDateOnly(getTaskDueDate(task));
    if (fallback) events.push({ date: fallback, type: 'task' });
  }
  return events;
}

export function getTaskStatus(task) {
  if (task?.completed === true || task?.isCompleted === true || task?.status === 'completed' || task?.status === 'Completed') {
    return 'completed';
  }
  return 'pending';
}

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function inPeriod(task, period, today) {
  if (period === 'all') return true;
  const start = periodStart(today, period);
  return getTaskActivityEvents(task).some(({ date }) => date >= start && date <= today);
}

function countRows(tasks, getLabel) {
  const counts = new Map();
  tasks.forEach((task) => {
    const label = getLabel(task);
    counts.set(label, (counts.get(label) || 0) + 1);
  });
  return [...counts.entries()]
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));
}

export function formatDateLabel(date) {
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function buildAnalytics(tasks = [], period = '30', now = new Date()) {
  const today = startOfToday(now);
  const selected = (Array.isArray(tasks) ? tasks : []).filter((task) => inPeriod(task, period, today));
  const completedTasks = selected.filter((task) => getTaskStatus(task) === 'completed');
  const pendingTasks = selected.filter((task) => getTaskStatus(task) === 'pending');
  const overdueTasks = pendingTasks.filter((task) => {
    const due = toDateOnly(getTaskDueDate(task));
    return due && due < today;
  });
  const total = selected.length;
  const completed = completedTasks.length;
  const pending = pendingTasks.length;

  const priorityRows = countRows(selected, (task) => {
    const priority = String(task?.priority || 'Not set');
    return priority.charAt(0).toUpperCase() + priority.slice(1).toLowerCase();
  });
  const categoryRows = countRows(selected, (task) => String(task?.category || 'Uncategorized'));

  const activityEvents = (Array.isArray(tasks) ? tasks : [])
    .flatMap((task) => getTaskActivityEvents(task).map((event) => ({ ...event, task })))
    .filter(({ date }) => period === 'all' || (date >= periodStart(today, period) && date <= today));
  let dailyRows = [];
  if (period === 'all' && activityEvents.length > 0) {
    const dates = activityEvents.map(({ date }) => date.getTime());
    const firstDate = new Date(Math.min(...dates));
    const lastDate = new Date(Math.max(...dates));
    const span = Math.round((Date.UTC(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate())
      - Date.UTC(firstDate.getFullYear(), firstDate.getMonth(), firstDate.getDate())) / (24 * 60 * 60 * 1000)) + 1;
    dailyRows = Array.from({ length: span }, (_, index) => {
      const date = new Date(firstDate);
      date.setDate(firstDate.getDate() + index);
      const count = activityEvents.filter(({ date: activityDate }) => dateKey(activityDate) === dateKey(date)).length;
      return { date: dateKey(date), label: formatDateLabel(date), count };
    });
  } else if (period !== 'all') {
    const days = Number(period);
    const start = periodStart(today, period);
    dailyRows = Array.from({ length: days }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      const count = activityEvents.filter(({ date: activityDate }) => dateKey(activityDate) === dateKey(date)).length;
      return { date: dateKey(date), label: formatDateLabel(date), count };
    });
  }
  const maxDailyCount = Math.max(1, ...dailyRows.map((row) => row.count));
  const hasActivity = dailyRows.some((row) => row.count > 0);

  return {
    total,
    completed,
    pending,
    overdue: overdueTasks.length,
    completionRate: total ? Math.round((completed / total) * 100) : 0,
    priorityRows,
    categoryRows,
    dailyRows,
    maxDailyCount,
    hasActivity,
  };
}

function periodStart(today, period) {
  const start = new Date(today);
  start.setDate(start.getDate() - (Number(period) - 1));
  return start;
}
