import React, { useMemo, useState } from 'react';
import { buildAnalytics } from '../utils/productivityAnalyticsUtils';
import './ProductivityAnalytics.css';

function StatCard({ label, value, helper, icon, tone = 'blue' }) {
  return (
    <article className={`pa-stat-card pa-tone-${tone}`}>
      <div className="pa-stat-top">
        <span className="pa-stat-label">{label}</span>
        <span className="pa-stat-icon" aria-hidden="true">{icon}</span>
      </div>
      <strong className="pa-stat-value">{value}</strong>
      <span className="pa-stat-helper">{helper}</span>
    </article>
  );
}

function BarList({ title, rows, emptyText = 'No data available' }) {
  const max = Math.max(1, ...rows.map((row) => row.value));
  return (
    <section className="pa-panel">
      <h3>{title}</h3>
      {rows.length === 0 ? <p className="pa-muted">{emptyText}</p> : (
        <div className="pa-bar-list">
          {rows.map((row) => (
            <div className="pa-bar-row" key={row.label}>
              <div className="pa-bar-heading">
                <span>{row.label}</span>
                <strong>{row.value}</strong>
              </div>
              <div className="pa-bar-track" role="img" aria-label={`${row.label}: ${row.value}`}>
                <div className="pa-bar-fill" style={{ width: `${(row.value / max) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default function ProductivityAnalytics({ tasks = [], isDarkMode = false, onBack }) {
  const [period, setPeriod] = useState('30');
  const analytics = useMemo(() => buildAnalytics(tasks, period), [tasks, period]);

  return (
    <main className={`pa-page ${isDarkMode ? 'pa-dark' : ''}`}>
      <div className="pa-container">
        <header className="pa-header">
          <div>
            <p className="pa-eyebrow">YOUR PRODUCTIVITY OVERVIEW</p>
            <h1>Productivity Analytics</h1>
            <p className="pa-muted">Understand your task progress and build consistent habits.</p>
          </div>
          <div className="pa-header-actions">
            <label className="pa-period-label">
              <span>Time period</span>
              <select value={period} onChange={(event) => setPeriod(event.target.value)}>
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="all">All tasks</option>
              </select>
            </label>
            {onBack && <button className="pa-back-button" type="button" onClick={onBack}>Back to planner</button>}
          </div>
        </header>

        <section className="pa-stat-grid" aria-label="Task summary">
          <StatCard label="Total tasks" value={analytics.total} helper="Tasks in selected period" icon="▤" tone="blue" />
          <StatCard label="Completed" value={analytics.completed} helper={`${analytics.completionRate}% completion rate`} icon="✓" tone="green" />
          <StatCard label="Pending" value={analytics.pending} helper="Tasks not completed" icon="◷" tone="amber" />
          <StatCard label="Overdue" value={analytics.overdue} helper="Past due and still pending" icon="!" tone="rose" />
        </section>

        <section className="pa-main-grid">
          <div className="pa-panel pa-progress-panel">
            <div className="pa-panel-title-row">
              <div>
                <h3>Overall completion</h3>
                <p className="pa-muted">Completed tasks compared with all tasks.</p>
              </div>
              <strong className="pa-percent">{analytics.completionRate}%</strong>
            </div>
            <div className="pa-progress-track" role="img" aria-label={`${analytics.completionRate}% of tasks completed`}>
              <div className="pa-progress-fill" style={{ width: `${analytics.completionRate}%` }} />
            </div>
            <div className="pa-progress-legend">
              <span><i className="pa-dot pa-dot-green" /> Completed ({analytics.completed})</span>
              <span><i className="pa-dot pa-dot-gray" /> Remaining ({analytics.pending})</span>
            </div>
          </div>
          <div className="pa-panel">
            <h3>Task status</h3>
            <div className="pa-status-list">
              <div><span>Completed</span><strong>{analytics.completed}</strong></div>
              <div><span>Pending</span><strong>{analytics.pending}</strong></div>
              <div><span>Overdue</span><strong>{analytics.overdue}</strong></div>
            </div>
            <p className="pa-muted pa-small">Overdue tasks are included in pending tasks.</p>
          </div>
        </section>

        <section className="pa-chart-grid">
          <BarList title="Priority distribution" rows={analytics.priorityRows} />
          <BarList title="Tasks by category" rows={analytics.categoryRows} />
        </section>

        <section className="pa-panel">
          <div className="pa-panel-title-row">
            <div>
              <h3>Recent task activity</h3>
              <p className="pa-muted">Tasks completed or added in the selected period, grouped by activity date.</p>
            </div>
            <span className="pa-chart-caption">Completion and creation activity</span>
          </div>
          {!analytics.hasActivity ? (
            <p className="pa-muted">No task activity found for this period.</p>
          ) : (
            <div className="pa-activity-scroll">
              <div
                className="pa-activity-chart"
                style={{ '--pa-day-count': analytics.dailyRows.length }}
              >
                {analytics.dailyRows.map((day) => (
                  <div className="pa-activity-column" key={day.date} title={`${day.label}: ${day.count} task(s)`}>
                    <div className="pa-activity-bar-wrap">
                      <div className="pa-activity-bar" style={{ height: `${Math.max(5, (day.count / analytics.maxDailyCount) * 100)}%` }} />
                    </div>
                    <span>{day.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <footer className="pa-footer">
          Analytics are calculated from the tasks currently stored in your planner. No task data is sent to an external analytics service.
        </footer>
      </div>
    </main>
  );
}
