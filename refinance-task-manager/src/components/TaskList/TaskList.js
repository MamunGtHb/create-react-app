import React from 'react';
import { PHASES } from '../../data/defaultTasks';
import TaskItem from '../TaskItem/TaskItem';
import './TaskList.css';

function TaskList({ tasks, onStatusChange, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="task-list-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
        </svg>
        <p>No tasks match your filters.</p>
        <span>Try adjusting the search or filters above.</span>
      </div>
    );
  }

  // Group tasks by phase, preserving PHASES order
  const grouped = PHASES.reduce((acc, phase) => {
    const phaseTasks = tasks.filter((t) => t.phase === phase.id);
    if (phaseTasks.length > 0) {
      acc.push({ phase, tasks: phaseTasks });
    }
    return acc;
  }, []);

  return (
    <div className="task-list">
      {grouped.map(({ phase, tasks: phaseTasks }) => {
        const completed = phaseTasks.filter((t) => t.status === 'completed').length;
        const pct = Math.round((completed / phaseTasks.length) * 100);

        return (
          <section key={phase.id} className="task-group">
            <div className="task-group-header">
              <span className="group-dot" style={{ background: phase.color }} />
              <h2 className="group-title">{phase.label}</h2>
              <span className="group-count">{completed}/{phaseTasks.length}</span>
              <div className="group-bar-track">
                <div
                  className="group-bar-fill"
                  style={{ width: `${pct}%`, background: phase.color }}
                />
              </div>
            </div>
            <div className="task-group-items">
              {phaseTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onStatusChange={onStatusChange}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default TaskList;
