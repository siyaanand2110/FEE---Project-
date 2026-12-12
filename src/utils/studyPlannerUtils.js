export function getScheduleProgress(sessions) {
  if (!sessions.length) return 0;
  return Math.round((sessions.filter((session) => session.completed).length / sessions.length) * 100);
}
