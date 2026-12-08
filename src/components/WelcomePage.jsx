import {
  Calendar,
  ListTodo,
  ShieldCheck,
  ArrowRight,
  LogIn,
  Clock,
} from './icons';

/**
 * WelcomePage Component
 * Clean, realistic 2nd-year CSE student project welcome view.
 * Developed by Member 1 (Introduction & Planning).
 */
export default function WelcomePage({
  onGetStarted,
  onSignIn,
  isDarkMode,
}) {
  return (
    <div
      className={`landing-shell min-h-[calc(100vh-4.25rem)] flex flex-col justify-between transition-colors ${
        isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'
      }`}
    >
      {/* Main Hero */}
      <main className="landing-main w-full px-4 py-12 sm:px-6 lg:px-10 2xl:px-16 text-center flex-1 flex flex-col justify-center items-center">
        {/* Project Tag */}
        <div className="landing-tag inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded-full text-xs font-semibold mb-6">
          <span>Your day, organized with ease</span>
        </div>

        {/* Title */}
        <h1 className="landing-title text-4xl sm:text-5xl font-extrabold tracking-tight mb-3">
          SmartTo-Do and Daily Planner
        </h1>
        <p className="landing-subtitle text-xl sm:text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-6">
          Manage your day efficiently
        </p>

        {/* Natural description */}
        <p className="landing-description max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
          Plan your tasks, organize your priorities, and keep track of your daily work in one place.
          Built with task analytics, automated overdue tracking, rule-based smart suggestions, and a Pomodoro focus timer.
        </p>

        {/* Action Buttons */}
        <div className="landing-actions flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-14">
          <button
            onClick={onGetStarted}
            className="landing-primary-button w-full sm:w-auto px-6 py-3 text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <span>Open Planner Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onSignIn}
            className={`landing-secondary-button w-full sm:w-auto px-6 py-3 text-base font-semibold border rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 ${
              isDarkMode
                ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <LogIn className="w-4 h-4 text-slate-500" />
            <span>Sign In</span>
          </button>
        </div>

        {/* Feature Cards Grid */}
        <div className="landing-features grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full text-left">
          <div
            className={`landing-feature-card p-4 rounded-xl border transition-colors ${
              isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3">
              <ListTodo className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-sm mb-1">Task Management</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              CRUD, priority tagging, categorization, and rule-based smart suggestions.
            </p>
          </div>

          <div
            className={`landing-feature-card p-4 rounded-xl border transition-colors ${
              isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-sm mb-1">Analytics & Overdue</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Real-time counts for Total, Completed, Pending, and Overdue tasks.
            </p>
          </div>

          <div
            className={`landing-feature-card p-4 rounded-xl border transition-colors ${
              isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3">
              <Clock className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-sm mb-1">Pomodoro Focus</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Built-in 25-minute sprint timer to maintain focused study sessions.
            </p>
          </div>

          <div
            className={`landing-feature-card p-4 rounded-xl border transition-colors ${
              isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-3">
              <Calendar className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-sm mb-1">Date Calendar</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Interactive monthly view with overdue detection and today marker.
            </p>
          </div>
        </div>


      </main>

      {/* Footer */}
      <footer
        className={`border-t py-4 text-center text-xs text-slate-500 dark:text-slate-400 transition-colors ${
          isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <p>SmartTo-Do and Daily Planner &bull; Plan with clarity. Make progress.</p>
      </footer>
    </div>
  );
}
