import React, { useState } from 'react';
import './TaskItem.css';

const STATUS_CYCLE = ['not-started', 'in-progress', 'completed'];
const STATUS_LABELS = {
  'not-started': 'Not Started',
  'in-progress': 'In Progress',
  completed: 'Completed',
};
const PRIORITY_LABELS = { high: 'High', medium: 'Medium', low: 'Low' };

function TaskItem({ task, onStatusChange, onEdit, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const today = new Date().toISOString().split('T')[0];
  const isOverdue = task.dueDate && task.dueDate < today && task.status !== 'completed';

  const cycleStatus = () => {
    const idx = STATUS_CYCLE.indexOf(task.status);
    const next = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];
    onStatusChange(task.id, next);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const [y, m, d] = dateStr.split('-');
    return `${d}/${m}/${y}`;
  };

  return (
    <div className={`task-item ${task.status} ${isOverdue ? 'overdue' : ''}`}>
      <div className="task-item-main">
        <button
          className={`status-btn status-${task.status}`}
          onClick={cycleStatus}
          title={`Status: ${STATUS_LABELS[task.status]} — click to advance`}
        >
          {task.status === 'completed' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
          {task.status === 'in-progress' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="6" />
            </svg>
          )}
        </button>

        <div className="task-content" onClick={() => setExpanded((v) => !v)}>
          <div className="task-title-row">
            <span className="task-title">{task.title}</span>
            <div className="task-badges">
              <span className={`priority-badge priority-${task.priority}`}>
                {PRIORITY_LABELS[task.priority]}
              </span>
              <span className={`status-badge status-badge-${task.status}`}>
                {STATUS_LABELS[task.status]}
              </span>
            </div>
          </div>

          <div className="task-meta">
            {task.dueDate && (
              <span className={`task-due ${isOverdue ? 'due-overdue' : ''}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                {isOverdue ? 'Overdue · ' : ''}{formatDate(task.dueDate)}
              </span>
            )}
            {task.description && (
              <button className="expand-btn" onClick={(e) => { e.stopPropagation(); setExpanded((v) => !v); }}>
                {expanded ? 'Less' : 'More'}
              </button>
            )}
          </div>

          {expanded && (
            <div className="task-details">
              {task.description && <p className="task-description">{task.description}</p>}
              {task.notes && (
                <div className="task-notes">
                  <strong>Notes:</strong> {task.notes}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="task-actions">
          <button className="action-btn edit-btn" onClick={() => onEdit(task)} title="Edit task">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          <button className="action-btn delete-btn" onClick={() => onDelete(task.id)} title="Delete task">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
              <path d="M10 11v6M14 11v6" />
              <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskItem;
