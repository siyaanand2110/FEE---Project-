import { useEffect, useState } from 'react';

const STORAGE_KEY = 'smart-planner-study-plans';

export default function useStudyPlanner() {
  const [sessions, setSessions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Could not load study plans:', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    } catch (error) {
      console.error('Could not save study plans:', error);
    }
  }, [sessions]);

  const replaceSessions = (newSessions) => setSessions(newSessions);
  const updateSession = (id, changes) => {
    setSessions((current) => current.map((item) => item.id === id ? { ...item, ...changes } : item));
  };
  const deleteSession = (id) => setSessions((current) => current.filter((item) => item.id !== id));

  return { sessions, replaceSessions, updateSession, deleteSession };
}
