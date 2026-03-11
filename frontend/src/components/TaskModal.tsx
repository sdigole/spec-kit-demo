import React, { useState, useEffect, useCallback } from 'react';
import { FocusTrap } from 'focus-trap-react';
import type { Task } from '../services/TaskService';
import './TaskModal.css';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  taskToEdit?: Task;
}

const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  onClose,
  onSave,
  taskToEdit,
}) => {
  const [formData, setFormData] = useState<Task>(() => {
    if (taskToEdit) {
      const date = taskToEdit.dueDate
        ? new Date(taskToEdit.dueDate).toISOString().slice(0, 16)
        : '';
      return { ...taskToEdit, dueDate: date };
    }
    return {
      title: '',
      description: '',
      priority: 3,
      dueDate: '',
      status: 'Pending',
    };
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const [isDirty, setIsDirty] = useState(false);

  const handleClose = useCallback(() => {
    if (
      isDirty &&
      !window.confirm(
        'You have unsaved changes. Are you sure you want to close?',
      )
    ) {
      return;
    }
    onClose();
  }, [isDirty, onClose]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleClose, isOpen]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (formData.priority < 1 || formData.priority > 5)
      newErrors.priority = 'Priority must be between 1 and 5';

    const dueDate = new Date(formData.dueDate);
    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required';
    } else if (dueDate <= new Date()) {
      newErrors.dueDate = 'Due date must be in the future';
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setSummaryError('Please correct the errors below before submitting.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      // Optimistic save could be handled in parent,
      // but here we just pass the data back.
      onSave(formData);
      onClose();
    } catch (err: unknown) {
      const axiosError = err as {
        response?: {
          data?: {
            detail?: string;
            title?: string;
            errors?: Array<{ field: string; message: string }>;
          };
        };
      };
      setSummaryError(
        axiosError.response?.data?.detail ||
          axiosError.response?.data?.title ||
          'An unexpected error occurred.',
      );
      // Handle RFC 7807 field errors if returned
      if (axiosError.response?.data?.errors) {
        const fieldErrors: Record<string, string> = {};
        axiosError.response.data.errors.forEach(
          (e: { field: string; message: string }) => {
            fieldErrors[e.field] = e.message;
          },
        );
        setErrors(fieldErrors);
      }
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'priority' ? parseInt(value) || 0 : value,
    }));
    setIsDirty(true);
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  return (
    <div className="modal-overlay">
      <FocusTrap>
        <div className="modal-content" role="dialog" aria-modal="true">
          <form onSubmit={handleSubmit}>
            <div className="modal-header">
              <h2>{taskToEdit ? 'Edit Task' : 'Create New Task'}</h2>
              <button
                type="button"
                className="close-btn"
                onClick={handleClose}
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>

            <div className="modal-body">
              {summaryError && (
                <div className="error-summary">{summaryError}</div>
              )}

              <div className="form-group">
                <label htmlFor="title">Title</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className={errors.title ? 'invalid' : ''}
                  placeholder="e.g. Finish project spec"
                />
                {errors.title && (
                  <div className="error-message">{errors.title}</div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="description">Description (Optional)</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Provide more context..."
                />
              </div>

              <div className="form-group">
                <label htmlFor="priority">Priority (1-5)</label>
                <input
                  type="number"
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className={errors.priority ? 'invalid' : ''}
                />
                {errors.priority && (
                  <div className="error-message">{errors.priority}</div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="dueDate">Due Date</label>
                <input
                  type="datetime-local"
                  id="dueDate"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  className={errors.dueDate ? 'invalid' : ''}
                />
                {errors.dueDate && (
                  <div className="error-message">{errors.dueDate}</div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleClose}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {taskToEdit ? 'Update Task' : 'Create Task'}
              </button>
            </div>
          </form>
        </div>
      </FocusTrap>
    </div>
  );
};

export default TaskModal;
