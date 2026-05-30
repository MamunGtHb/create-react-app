import React from 'react';
import './Header.css';

function Header({ tasks, onAddTask }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'completed').length;
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length;
  const today = new Date().toISOString().split('T')[0];
  const overdue = tasks.filter(
    (t) => t.dueDate && t.dueDate < today && t.status !== 'completed'
  ).length;
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="header-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <div>
            <h1 className="header-title">Refinance Task Manager</h1>
            <p className="header-subtitle">Track every step of your home loan refinance</p>
          </div>
        </div>

        <div className="header-actions">
          <div className="header-stats">
            <div className="stat-chip stat-total">
              <span className="stat-value">{total}</span>
              <span className="stat-label">Total</span>
            </div>
            <div className="stat-chip stat-done">
              <span className="stat-value">{completed}</span>
              <span className="stat-label">Done</span>
            </div>
            <div className="stat-chip stat-progress">
              <span className="stat-value">{inProgress}</span>
              <span className="stat-label">In Progress</span>
            </div>
            {overdue > 0 && (
              <div className="stat-chip stat-overdue">
                <span className="stat-value">{overdue}</span>
                <span className="stat-label">Overdue</span>
              </div>
            )}
            <div className="stat-chip stat-pct">
              <span className="stat-value">{pct}%</span>
              <span className="stat-label">Complete</span>
            </div>
          </div>
          <button className="btn-add" onClick={onAddTask}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add Task
          </button>
        </div>
      </div>

      <div className="header-progress-bar-track">
        <div
          className="header-progress-bar-fill"
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </header>
  );
}

export default Header;
