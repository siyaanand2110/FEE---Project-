import { BookOpen, CalendarDays, CheckCircle2, Home, ListTodo, Moon, Sun } from './icons';

export default function AppLayout({
  children,
  currentPage,
  isDarkMode,
  onToggleDarkMode,
  onNavigateHome,
  onNavigateDashboard,
  onNavigateStudyPlanner,
  onNavigateLanding,
  onNavigateCalendar,
  onNavigateAnalytics,
}) {
  return (
    <div className={`app-layout min-h-screen transition-colors ${isDarkMode ? 'dark' : ''}`}>
      <header className="site-header sticky top-0 z-50 border-b backdrop-blur-xl">
        <div className="site-header-inner mx-auto flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onNavigateLanding}
            className="site-brand flex min-w-0 items-center gap-3 text-left"
            aria-label="SmartTo-Do and Daily Planner home"
          >
            <span className="site-brand-mark flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/20">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="site-brand-title block truncate text-sm font-bold tracking-tight sm:text-base">
                SmartTo-Do <span className="text-blue-600 dark:text-blue-400">and Daily Planner</span>
              </span>
              <span className="site-brand-subtitle mt-0.5 block text-xs">Manage your day efficiently</span>
            </span>
          </button>

          <nav className="site-nav flex shrink-0 items-center gap-1.5 sm:gap-2" aria-label="Main navigation">
            <button
              type="button"
              onClick={onNavigateHome}
              aria-current={currentPage === 'welcome' ? 'page' : undefined}
              className={`site-nav-link inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3 ${currentPage === 'welcome' ? 'is-active' : ''}`}
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </button>
            <button
              type="button"
              onClick={onNavigateDashboard}
              aria-current={currentPage === 'planner' ? 'page' : undefined}
              className={`site-nav-link inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3 ${currentPage === 'planner' ? 'is-active' : ''}`}
            >
              <ListTodo className="h-4 w-4" />
              <span>Dashboard</span>
            </button>
            <button
              type="button"
              onClick={onNavigateStudyPlanner}
              aria-current={currentPage === 'study-planner' ? 'page' : undefined}
              className={`site-nav-link inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3 ${currentPage === 'study-planner' ? 'is-active' : ''}`}
            >
              <BookOpen className="h-4 w-4" />
              <span>Study Planner</span>
            </button>
            <button
              type="button"
              onClick={onNavigateCalendar}
              aria-current={currentPage === 'calendar' ? 'page' : undefined}
              className={`site-nav-link inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3 ${currentPage === 'calendar' ? 'is-active' : ''}`}
            >
              <CalendarDays className="h-4 w-4" />
              <span>Calendar</span>
            </button>
            <button
              type="button"
              onClick={onNavigateAnalytics}
              aria-current={currentPage === 'analytics' ? 'page' : undefined}
              className={`site-nav-link inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3 ${currentPage === 'analytics' ? 'is-active' : ''}`}
            >
              <span aria-hidden="true">▥</span>
              <span>Analytics</span>
            </button>
            <span className="site-nav-divider mx-0.5 hidden h-7 border-l sm:block" />
            <button
              type="button"
              onClick={onToggleDarkMode}
              className="site-theme-toggle inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition-colors sm:px-3"
              aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
              title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              <span className="hidden sm:inline">{isDarkMode ? 'Light' : 'Dark'}</span>
            </button>
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}
