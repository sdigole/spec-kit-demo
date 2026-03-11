import React, { useState, useEffect, useCallback } from 'react';
import TaskService from '../services/TaskService';
import type { Task } from '../services/TaskService';
import TaskItem from './TaskItem';
import TaskModal from './TaskModal';
import TaskFilterBar from './TaskFilterBar';
import ThemeToggle from './ThemeToggle';
import './TaskList.css';

const TaskList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<number | ''>('');

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const data = await TaskService.getAllTasks(
        statusFilter || undefined,
        priorityFilter || undefined,
      );
      setTasks(data);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, priorityFilter]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleAddTask = () => {
    setTaskToEdit(undefined);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleDeleteTask = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await TaskService.deleteTask(id);
        // Optimistic UI update
        setTasks(tasks.filter((t) => t.id !== id));
      } catch (error) {
        console.error('Failed to delete task:', error);
        fetchTasks(); // Reload if failed
      }
    }
  };

  const handleSaveTask = async (task: Task) => {
    try {
      if (task.id) {
        // Optimistic UI update for Edit
        setTasks(tasks.map((t) => (t.id === task.id ? task : t)));
        await TaskService.updateTask(task.id, task);
      } else {
        const newTask = await TaskService.createTask(task);
        setTasks([...tasks, newTask]);
      }
    } catch (error) {
      console.error('Failed to save task:', error);
      fetchTasks(); // Reload if failed
    }
  };

  return (
    <div className="task-list-container">
      <div className="list-header">
        <h1>My Tasks</h1>
        <div className="header-actions">
          <ThemeToggle />
          <button className="add-btn" onClick={handleAddTask}>
            <span>+</span> New Task
          </button>
        </div>
      </div>

      <TaskFilterBar
        statusFilter={statusFilter}
        priorityFilter={priorityFilter}
        onStatusChange={setStatusFilter}
        onPriorityChange={setPriorityFilter}
      />

      {loading && <div className="empty-state">Loading tasks...</div>}

      {!loading && tasks.length === 0 && (
        <div className="empty-state">
          <div>🗒</div>
          <p>No tasks yet. Click "New Task" to get started!</p>
        </div>
      )}

      <div className="task-items-list">
        {!loading &&
          tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
            />
          ))}
      </div>

      <TaskModal
        key={isModalOpen ? taskToEdit?.id || 'new' : 'closed'}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        taskToEdit={taskToEdit}
      />
    </div>
  );
};

export default TaskList;
