
/**
 * Member 4: Smart Reminder Utilities
 * Calculates upcoming, due-today and overdue tasks.
 */

export function getTaskReminderStatus(task, today = new Date()) {
  if (task.completed || !task.dueDate) {
    return null;
  }

  const [year, month, day] = task.dueDate.split('-').map(Number);

  const dueDate = new Date(year, month - 1, day);
  const currentDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const difference = Math.round(
    (dueDate - currentDate) / (1000 * 60 * 60 * 24)
  );

  if (difference < 0) {
    return 'overdue';
  }

  if (difference === 0) {
    return 'today';
  }

  if (difference <= 3) {
    return 'upcoming';
  }

  return null;
}

export function getTaskReminders(tasks, today = new Date()) {
  return tasks
    .map((task) => ({
      ...task,
      reminderStatus: getTaskReminderStatus(task, today),
    }))
    .filter((task) => task.reminderStatus !== null);
}
