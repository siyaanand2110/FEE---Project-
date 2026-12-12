
import useAchievements from '../hooks/useAchievements';

export default function Achievements({ tasks = [], isDarkMode = false }) {
  const {
    completedCount,
    points,
    achievements,
    nextAchievement,
  } = useAchievements(tasks);

  return (
    <section className={`p-5 rounded-2xl border ${
      isDarkMode
        ? 'bg-slate-900 border-slate-800 text-white'
        : 'bg-white border-slate-200 text-slate-800 shadow-sm'
    }`}>
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold">
            🏆 Achievements & Rewards
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Celebrate your study progress!
          </p>
        </div>

        <div className="bg-amber-100 text-amber-800 px-4 py-2 rounded-xl">
          <span className="text-xs font-semibold">Total Points</span>
          <p className="text-2xl font-extrabold">{points} ⭐</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {achievements.map((item) => (
          <div
            key={item.id}
            className={`p-4 rounded-xl border ${
              item.unlocked
                ? 'bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:border-amber-800'
                : isDarkMode
                ? 'bg-slate-800 border-slate-700'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="text-3xl mb-2">
              {item.unlocked ? item.icon : '🔒'}
            </div>

            <h3 className="font-bold text-sm">
              {item.title}
            </h3>

            <p className="text-xs text-slate-500 mt-1">
              {item.description}
            </p>

            <div className="mt-3">
              <div className="flex justify-between text-xs mb-1">
                <span>{item.progress}/{item.requirement}</span>
                <span>{item.unlocked ? 'Unlocked' : 'Locked'}</span>
              </div>

              <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full transition-all"
                  style={{ width: `${item.progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={`mt-5 p-4 rounded-xl ${isDarkMode ? 'bg-blue-950/50' : 'bg-blue-50'}`}>
        <p className={`text-sm font-semibold ${isDarkMode ? 'text-blue-200' : 'text-blue-700'}`}>
          🎯 Your Progress
        </p>

        <p className={`text-sm mt-1 ${isDarkMode ? 'text-slate-200' : 'text-slate-600'}`}>
          You have completed {completedCount} tasks.
          {nextAchievement
            ? ` Complete ${nextAchievement.requirement - completedCount} more task(s) to unlock ${nextAchievement.title}!`
            : ' Congratulations! You unlocked all achievements!'}
        </p>
      </div>
    </section>
  );
}
