import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TaskModal from '../components/TaskModal';

describe('TaskModal Validation', () => {
  const mockOnClose = vi.fn();
  const mockOnSave = vi.fn();

  it('shows error when title is empty', async () => {
    render(
      <TaskModal isOpen={true} onClose={mockOnClose} onSave={mockOnSave} />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Create Task/i }));

    expect(await screen.findByText(/Title is required/i)).toBeInTheDocument();
  });

  it('shows error when priority is out of range', async () => {
    render(
      <TaskModal isOpen={true} onClose={mockOnClose} onSave={mockOnSave} />,
    );

    const priorityInput = screen.getByLabelText(/Priority/i);
    fireEvent.change(priorityInput, { target: { value: '6' } });
    fireEvent.click(screen.getByRole('button', { name: /Create Task/i }));

    expect(
      await screen.findByText(/Priority must be between 1 and 5/i),
    ).toBeInTheDocument();
  });

  it('shows error when due date is in the past', async () => {
    render(
      <TaskModal isOpen={true} onClose={mockOnClose} onSave={mockOnSave} />,
    );

    const dateInput = screen.getByLabelText(/Due Date/i);
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 1);

    fireEvent.change(dateInput, {
      target: { value: pastDate.toISOString().slice(0, 16) },
    });
    fireEvent.click(screen.getByRole('button', { name: /Create Task/i }));

    expect(
      await screen.findByText(/Due date must be in the future/i),
    ).toBeInTheDocument();
  });
});
