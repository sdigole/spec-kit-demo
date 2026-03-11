import React from 'react';
import type { Task } from '../services/TaskService';
import './TaskItem.css';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onEdit, onDelete }) => {
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'status-pending';
      case 'In Progress':
        return 'status-in-progress';
      case 'Completed':
        return 'status-completed';
      default:
        return '';
    }
  };

  const getPriorityClass = (priority: number) => {
    if (priority >= 4) return 'priority-high';
    if (priority >= 3) return 'priority-mid';
    return 'priority-low';
  };

  return (
    <div className="task-item">
      <div className="task-info">
        <div className="task-title">{task.title}</div>
        {task.description && (
          <div className="task-description">{task.description}</div>
        )}
        <div className="task-meta">
          <span className={`badge ${getStatusClass(task.status)}`}>
            {task.status}
          </span>
          <span className={getPriorityClass(task.priority)}>
            Priority: {task.priority}
          </span>
          <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
        </div>
      </div>
      <div className="task-actions">
        <button
          className="icon-btn edit-icon"
          onClick={() => onEdit(task)}
          title="Edit Task"
        >
          ✎
        </button>
        <button
          className="icon-btn delete-icon"
          onClick={() => task.id && onDelete(task.id)}
          title="Delete Task"
        >
          🗑
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
