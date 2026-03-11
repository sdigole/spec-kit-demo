import React from 'react';
import './TaskFilterBar.css';

interface TaskFilterBarProps {
  statusFilter: string;
  priorityFilter: number | '';
  onStatusChange: (status: string) => void;
  onPriorityChange: (priority: number | '') => void;
}

const TaskFilterBar: React.FC<TaskFilterBarProps> = ({
  statusFilter,
  priorityFilter,
  onStatusChange,
  onPriorityChange,
}) => {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label htmlFor="status-filter">Status:</label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="priority-filter">Priority:</label>
        <select
          id="priority-filter"
          value={priorityFilter}
          onChange={(e) =>
            onPriorityChange(e.target.value ? parseInt(e.target.value) : '')
          }
        >
          <option value="">All</option>
          <option value="1">1 (Low)</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5 (High)</option>
        </select>
      </div>
    </div>
  );
};

export default TaskFilterBar;
