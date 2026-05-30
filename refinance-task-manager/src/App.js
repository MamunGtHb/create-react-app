import React, { useState, useCallback } from 'react';
import './App.css';
import useLocalStorage from './hooks/useLocalStorage';
import defaultTasks from './data/defaultTasks';
import Header from './components/Header/Header';
import Dashboard from './components/Dashboard/Dashboard';
import FilterBar from './components/FilterBar/FilterBar';
import TaskList from './components/TaskList/TaskList';
import TaskForm from './components/TaskForm/TaskForm';

function applyFilters(tasks, filter) {
  return tasks.filter((task) => {
    if (filter.phase !== 'all' && task.phase !== filter.phase) return false;
    if (filter.status !== 'all' && task.status !== filter.status) return false;
    if (filter.priority !== 'all' && task.priority !== filter.priority) return false;
    if (filter.search) {
      const q = filter.search.toLowerCase();
      if (
        !task.title.toLowerCase().includes(q) &&
        !task.description.toLowerCase().includes(q)
      )
        return false;
    }
    return true;
  });
}

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function App() {
  const [tasks, setTasks] = useLocalStorage('refinance-tasks', defaultTasks);
  const [filter, setFilter] = useState({ phase: 'all', status: 'all', priority: 'all', search: '' });
  const [editingTask, setEditingTask] = useState(null);
  const [showDashboard, setShowDashboard] = useState(true);

  const filteredTasks = applyFilters(tasks, filter);

  const handleStatusChange = useCallback((id, newStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t))
    );
  }, [setTasks]);

  const handleEdit = useCallback((task) => {
    setEditingTask(task);
  }, []);

  const handleDelete = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, [setTasks]);

  const handleAddTask = useCallback(() => {
    setEditingTask({});
  }, []);

  const handleSave = useCallback((formData) => {
    if (formData.id) {
      setTasks((prev) =>
        prev.map((t) => (t.id === formData.id ? { ...t, ...formData } : t))
      );
    } else {
      const newTask = {
        ...formData,
        id: makeId(),
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [...prev, newTask]);
    }
    setEditingTask(null);
  }, [setTasks]);

  const handleCloseForm = useCallback(() => {
    setEditingTask(null);
  }, []);

  return (
    <div className="app">
      <Header tasks={tasks} onAddTask={handleAddTask} />

      <div className="app-body">
        <Dashboard
          tasks={tasks}
          visible={showDashboard}
          onToggle={() => setShowDashboard((v) => !v)}
        />

        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          taskCount={filteredTasks.length}
        />

        <TaskList
          tasks={filteredTasks}
          onStatusChange={handleStatusChange}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {editingTask !== null && (
        <TaskForm
          task={editingTask}
          onSave={handleSave}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}

export default App;
