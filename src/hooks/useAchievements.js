
import { useMemo } from 'react';

const ACHIEVEMENT_DEFINITIONS = [
  {
    id: 'first-step',
    title: 'First Step',
    description: 'Complete your first task.',
    icon: '🌱',
    requirement: 1,
  },
  {
    id: 'task-master',
    title: 'Task Master',
    description: 'Complete 10 tasks.',
    icon: '🏆',
    requirement: 10,
  },
  {
    id: 'goal-achiever',
    title: 'Goal Achiever',
    description: 'Complete 25 tasks.',
    icon: '🚀',
    requirement: 25,
  },
];

export default function useAchievements(tasks = []) {
  return useMemo(() => {
    const completedCount = tasks.filter(
      task => task.completed
    ).length;

    const achievements = ACHIEVEMENT_DEFINITIONS.map(item => ({
      ...item,
      unlocked: completedCount >= item.requirement,
      progress: Math.min(completedCount, item.requirement),
      progressPercent: Math.min(
        100,
        (completedCount / item.requirement) * 100
      ),
    }));

    const nextAchievement = achievements.find(
      item => !item.unlocked
    ) || null;

    return {
      completedCount,
      points: completedCount * 10,
      achievements,
      nextAchievement,
    };
  }, [tasks]);
}
