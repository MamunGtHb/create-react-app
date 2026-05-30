import React from 'react';
import { PHASES } from '../../data/defaultTasks';
import './FilterBar.css';

function FilterBar({ filter, onFilterChange, taskCount }) {
  const handleChange = (field) => (e) => {
    onFilterChange({ ...filter, [field]: e.target.value });
  };

  const clearAll = () => {
    onFilterChange({ phase: 'all', status: 'all', priority: 'all', search: '' });
  };

  const isFiltered =
    filter.phase !== 'all' ||
    filter.status !== 'all' ||
    filter.priority !== 'all' ||
    filter.search !== '';

  return (
    <div className="filter-bar">
      <div className="filter-bar-inner">
        <div className="filter-search-wrap">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            className="filter-search"
            placeholder="Search tasks..."
            value={filter.search}
            onChange={handleChange('search')}
          />
        </div>

        <div className="filter-selects">
          <select
            className="filter-select"
            value={filter.phase}
            onChange={handleChange('phase')}
          >
            <option value="all">All Phases</option>
            {PHASES.map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>

          <select
            className="filter-select"
            value={filter.status}
            onChange={handleChange('status')}
          >
            <option value="all">All Statuses</option>
            <option value="not-started">Not Started</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <select
            className="filter-select"
            value={filter.priority}
            onChange={handleChange('priority')}
          >
            <option value="all">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div className="filter-meta">
          <span className="filter-count">{taskCount} task{taskCount !== 1 ? 's' : ''}</span>
          {isFiltered && (
            <button className="filter-clear" onClick={clearAll}>
              Clear filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default FilterBar;
