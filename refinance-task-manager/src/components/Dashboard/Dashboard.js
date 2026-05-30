import React from 'react';
import { PHASES } from '../../data/defaultTasks';
import './Dashboard.css';

function Dashboard({ tasks, visible, onToggle }) {
  const today = new Date().toISOString().split('T')[0];

  const phaseStats = PHASES.map((phase) => {
    const phaseTasks = tasks.filter((t) => t.phase === phase.id);
    const completed = phaseTasks.filter((t) => t.status === 'completed').length;
    const inProgress = phaseTasks.filter((t) => t.status === 'in-progress').length;
    const overdue = phaseTasks.filter(
      (t) => t.dueDate && t.dueDate < today && t.status !== 'completed'
    ).length;
    const pct = phaseTasks.length === 0 ? 0 : Math.round((completed / phaseTasks.length) * 100);
    return { ...phase, total: phaseTasks.length, completed, inProgress, overdue, pct };
  });

  return (
    <div className="dashboard-wrapper">
      <button className="dashboard-toggle" onClick={onToggle}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`toggle-chevron ${visible ? 'open' : ''}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
        <span>Progress Overview</span>
      </button>

      {visible && (
        <div className="dashboard-grid">
          {phaseStats.map((phase) => (
            <div key={phase.id} className="phase-card">
              <div className="phase-card-header">
                <span className="phase-dot" style={{ background: phase.color }} />
                <span className="phase-name">{phase.label}</span>
                <span className="phase-pct">{phase.pct}%</span>
              </div>
              <div className="phase-bar-track">
                <div
                  className="phase-bar-fill"
                  style={{ width: `${phase.pct}%`, background: phase.color }}
                />
              </div>
              <div className="phase-counts">
                <span>{phase.completed}/{phase.total} done</span>
                {phase.inProgress > 0 && (
                  <span className="count-in-progress">{phase.inProgress} in progress</span>
                )}
                {phase.overdue > 0 && (
                  <span className="count-overdue">{phase.overdue} overdue</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
