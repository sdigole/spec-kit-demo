import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TaskFilterBar from '../components/TaskFilterBar';

describe('TaskFilterBar', () => {
  const mockOnStatusChange = vi.fn();
  const mockOnPriorityChange = vi.fn();

  it('calls onStatusChange when status is selected', () => {
    render(
      <TaskFilterBar
        statusFilter=""
        priorityFilter=""
        onStatusChange={mockOnStatusChange}
        onPriorityChange={mockOnPriorityChange}
      />,
    );

    const statusSelect = screen.getByLabelText(/Status:/i);
    fireEvent.change(statusSelect, { target: { value: 'In Progress' } });

    expect(mockOnStatusChange).toHaveBeenCalledWith('In Progress');
  });

  it('calls onPriorityChange when priority is selected', () => {
    render(
      <TaskFilterBar
        statusFilter=""
        priorityFilter=""
        onStatusChange={mockOnStatusChange}
        onPriorityChange={mockOnPriorityChange}
      />,
    );

    const prioritySelect = screen.getByLabelText(/Priority:/i);
    fireEvent.change(prioritySelect, { target: { value: '4' } });

    expect(mockOnPriorityChange).toHaveBeenCalledWith(4);
  });
});
