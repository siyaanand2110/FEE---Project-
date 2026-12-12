import { useState, useEffect } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import WelcomePage from './components/WelcomePage';
import SignInPage from './components/SignInPage';
import PlannerDashboard from './components/PlannerDashboard';
import CalendarPage from './components/CalendarPage';
import FocusTimerModal from './components/FocusTimerModal';
import AppLayout from './components/AppLayout';
import ProductivityAnalytics from './components/ProductivityAnalytics';
import AIStudyPlanner from './components/AIStudyPlanner';

/**
 * SmartTo-Do and Daily Planner
 * Academic 2nd-Year B.E./B.Tech CSE Project
 * 
 * Main coordinator component managing top-level page routing,
 * tasks state persistence via custom useLocalStorage hook,
 * dark mode theme toggling, and Pomodoro focus modal.
 */

// Initial realistic student sample tasks
const INITIAL_TASKS = [
  {
    id: 1,
    title: 'Complete Java Assignment',
    priority: 'High',
    category: 'Assignment',
    dueDate: '2026-10-02',
    createdAt: '2026-09-28T10:00:00',
    completed: false,
  },
  {
    id: 2,
    title: 'Prepare DBMS Notes',
    priority: 'Medium',
    category: 'College',
    dueDate: '2026-10-04',
    createdAt: '2026-09-29T11:00:00',
    completed: false,
  },
  {
    id: 3,
    title: 'Prepare Project Presentation',
    priority: 'High',
    category: 'Exam',
    dueDate: '2026-10-06',
    createdAt: '2026-09-30T09:00:00',
    completed: true,
  },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [tasks, setTasks] = useLocalStorage('smart-planner-tasks', INITIAL_TASKS);
  const [userSession, setUserSession] = useState(null);

  // Feature 8: Dark Mode State with LocalStorage persistence
  const [isDarkMode, setIsDarkMode] = useLocalStorage('smart-planner-dark-mode', false);

  // Feature 7: Focused task for Pomodoro Modal
  const [focusTask, setFocusTask] = useState(null);

  // Synchronize 'dark' class on documentElement for Tailwind CSS support
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  // Add Task Handler (Member 2 & 3)
  const handleAddTask = ({ title, priority, category, dueDate }) => {
    const newTask = {
      id: Date.now(),
      title,
      priority: priority || 'Medium',
      category: category || 'College',
      dueDate,
      createdAt: new Date().toISOString(),
      completed: false,
      subtasks: [],
    };
    setTasks([newTask, ...tasks]);
  };

  // Update Task Handler (Preserves id, createdAt, and completed state)
  const handleUpdateTask = (updatedTask) => {
    setTasks(
      tasks.map((task) =>
        task.id === updatedTask.id
          ? {
              ...task,
              title: updatedTask.title,
              priority: updatedTask.priority,
              category: updatedTask.category || 'Other',
              dueDate: updatedTask.dueDate,
              createdAt: task.createdAt || new Date().toISOString(),
              completed: task.completed,
              subtasks: updatedTask.subtasks ?? task.subtasks ?? [],
            }
          : task
      )
    );
  };

  // Delete Task Handler
  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
    if (focusTask && focusTask.id === taskId) {
      setFocusTask(null);
    }
  };

  // Toggle Task Completion Handler
  const handleToggleComplete = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed: !task.completed,
              completedAt: !task.completed ? new Date().toISOString() : undefined,
            }
          : task
      )
    );
  };

  // Handle successful sign in
  const handleSignInSuccess = (userData) => {
    setUserSession(userData);
    setCurrentPage('planner');
  };

  return (
    <AppLayout
      currentPage={currentPage}
      isDarkMode={isDarkMode}
      onToggleDarkMode={toggleDarkMode}
      onNavigateHome={() => setCurrentPage('welcome')}
      onNavigateDashboard={() => setCurrentPage('planner')}
      onNavigateStudyPlanner={() => setCurrentPage('study-planner')}
      onNavigateLanding={() => setCurrentPage('welcome')}
      onNavigateCalendar={() => setCurrentPage('calendar')}
      onNavigateAnalytics={() => setCurrentPage('analytics')}
    >
      {currentPage === 'welcome' && (
        <WelcomePage
          isDarkMode={isDarkMode}
          onGetStarted={() => setCurrentPage('planner')}
          onSignIn={() => setCurrentPage('signin')}
        />
      )}

      {currentPage === 'signin' && (
        <SignInPage
          isDarkMode={isDarkMode}
          onSignInSuccess={handleSignInSuccess}
          onBack={() => setCurrentPage('welcome')}
        />
      )}

      {currentPage === 'calendar' && (
        <CalendarPage
          isDarkMode={isDarkMode}
          tasks={tasks}
          onToggleComplete={handleToggleComplete}
        />
      )}

      {currentPage === 'analytics' && (
        <ProductivityAnalytics
          tasks={tasks}
          isDarkMode={isDarkMode}
          onBack={() => setCurrentPage('planner')}
        />
      )}

      {currentPage === 'planner' && (
        <PlannerDashboard
          isDarkMode={isDarkMode}
          tasks={tasks}
          userSession={userSession}
          onAddTask={handleAddTask}
          onUpdateTask={handleUpdateTask}
          onDeleteTask={handleDeleteTask}
          onToggleComplete={handleToggleComplete}
          onStartFocus={(task) => setFocusTask(task)}
        />
      )}

      {currentPage === 'study-planner' && (
        <AIStudyPlanner
          isDarkMode={isDarkMode}
          tasks={tasks}
          onAddTask={handleAddTask}
          onBack={() => setCurrentPage('planner')}
        />
      )}

      {/* Feature 7: Pomodoro Focus Timer Modal */}
      {focusTask && (
        <FocusTimerModal
          task={focusTask}
          onClose={() => setFocusTask(null)}
          isDarkMode={isDarkMode}
        />
      )}
    </AppLayout>
  );
}
