import React, { useState, useEffect, useRef } from 'react';
import { PHASES } from '../../data/defaultTasks';
import './TaskForm.css';

const EMPTY_FORM = {
  title: '',
  description: '',
  phase: 'preparation',
  status: 'not-started',
  priority: 'medium',
  dueDate: '',
  notes: '',
};

function TaskForm({ task, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const titleRef = useRef(null);

  useEffect(() => {
    if (task && task.id) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        phase: task.phase || 'preparation',
        status: task.status || 'not-started',
        priority: task.priority || 'medium',
        dueDate: task.dueDate || '',
        notes: task.notes || '',
      });
    } else {
      setForm({ ...EMPTY_FORM, phase: task && task.phase ? task.phase : 'preparation' });
    }
    setTimeout(() => titleRef.current && titleRef.current.focus(), 50);
  }, [task]);

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: null }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    onSave({
      ...(task && task.id ? { id: task.id, createdAt: task.createdAt } : {}),
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      notes: form.notes.trim(),
    });
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const isEditing = task && task.id;

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header">
          <h2 id="modal-title">{isEditing ? 'Edit Task' : 'Add Task'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit} noValidate>
          <div className={`form-group ${errors.title ? 'has-error' : ''}`}>
            <label htmlFor="f-title">Task Title *</label>
            <input
              ref={titleRef}
              id="f-title"
              type="text"
              value={form.title}
              onChange={handleChange('title')}
              placeholder="e.g. Gather last 3 payslips"
            />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="f-desc">Description</label>
            <textarea
              id="f-desc"
              value={form.description}
              onChange={handleChange('description')}
              rows={3}
              placeholder="Optional — describe what needs to be done"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="f-phase">Phase</label>
              <select id="f-phase" value={form.phase} onChange={handleChange('phase')}>
                {PHASES.map((p) => (
                  <option key={p.id} value={p.id}>{p.label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="f-status">Status</label>
              <select id="f-status" value={form.status} onChange={handleChange('status')}>
                <option value="not-started">Not Started</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="f-priority">Priority</label>
              <select id="f-priority" value={form.priority} onChange={handleChange('priority')}>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="f-due">Due Date</label>
              <input
                id="f-due"
                type="date"
                value={form.dueDate}
                onChange={handleChange('dueDate')}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="f-notes">Notes</label>
            <textarea
              id="f-notes"
              value={form.notes}
              onChange={handleChange('notes')}
              rows={2}
              placeholder="Any personal notes or reminders"
            />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-save">
              {isEditing ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
