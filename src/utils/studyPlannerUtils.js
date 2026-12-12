import { daysBetween, toLocalDateString } from './dateUtils';

/**
 * Rule-based study schedule generator.
 * This is not an AI model: it distributes topics over available days and
 * reserves the final available day for revision when possible.
 */
export function generateStudySchedule({ subject, examDate, topics, hoursPerDay, sessionMinutes }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayString = toLocalDateString(today);
  const daysAvailable = daysBetween(todayString, examDate);

  if (!subject.trim()) throw new Error('Enter a subject name.');
  if (!examDate) throw new Error('Choose your exam date.');
  if (daysAvailable < 1) throw new Error('Choose an exam date at least one day in the future.');
  if (!topics.length) throw new Error('Enter at least one topic or chapter.');
  if (!Number.isFinite(hoursPerDay) || hoursPerDay <= 0 || hoursPerDay > 16) {
    throw new Error('Study hours must be between 0 and 16 per day.');
  }
  if (!Number.isFinite(sessionMinutes) || sessionMinutes < 15 || sessionMinutes > 180) {
    throw new Error('Session duration must be between 15 and 180 minutes.');
  }

  const sessionsPerDay = Math.max(1, Math.floor((hoursPerDay * 60) / sessionMinutes));
  const revisionDayCount = daysAvailable >= 3 ? 1 : 0;
  const learningDayCount = Math.max(1, daysAvailable - revisionDayCount);
  const maxTopicCount = learningDayCount * sessionsPerDay;
  if (topics.length > maxTopicCount) {
    throw new Error(`There is room for about ${maxTopicCount} topic sessions before the exam. Increase daily study hours, choose a shorter session, or reduce the topic list.`);
  }
  const sessions = [];
  let topicIndex = 0;

  for (let dayOffset = 0; dayOffset < learningDayCount && topicIndex < topics.length; dayOffset += 1) {
    const date = new Date(today);
    date.setDate(today.getDate() + dayOffset);
    for (let slot = 0; slot < sessionsPerDay && topicIndex < topics.length; slot += 1) {
      sessions.push({
        id: `study-${Date.now()}-${dayOffset}-${slot}-${topicIndex}`,
        subject: subject.trim(),
        topic: topics[topicIndex],
        date: toLocalDateString(date),
        duration: sessionMinutes,
        type: 'Learning',
        completed: false,
      });
      topicIndex += 1;
    }
  }

  if (revisionDayCount) {
    const revisionDate = new Date(today);
    revisionDate.setDate(today.getDate() + daysAvailable - 1);
    sessions.push({
      id: `study-${Date.now()}-revision`,
      subject: subject.trim(),
      topic: `Revise all ${subject.trim()} topics`,
      date: toLocalDateString(revisionDate),
      duration: Math.min(sessionMinutes, Math.round(hoursPerDay * 60)),
      type: 'Revision',
      completed: false,
    });
  }

  return sessions.sort((a, b) => a.date.localeCompare(b.date));
}

export function getScheduleProgress(sessions) {
  if (!sessions.length) return 0;
  return Math.round((sessions.filter((session) => session.completed).length / sessions.length) * 100);
}
