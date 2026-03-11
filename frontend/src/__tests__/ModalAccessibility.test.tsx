import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import TaskModal from '../components/TaskModal';

describe('TaskModal Accessibility', () => {
  const mockOnClose = vi.fn();
  const mockOnSave = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal('confirm', vi.fn());
  });

  it('should call onClose when ESC key is pressed', () => {
    render(
      <TaskModal isOpen={true} onClose={mockOnClose} onSave={mockOnSave} />,
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('should show confirmation when ESC is pressed and form is dirty', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false); // User cancels closing

    render(
      <TaskModal isOpen={true} onClose={mockOnClose} onSave={mockOnSave} />,
    );

    const titleInput = screen.getByLabelText(/Title/i);
    fireEvent.change(titleInput, { target: { value: 'New Task' } });

    fireEvent.keyDown(window, { key: 'Escape' });

    expect(window.confirm).toHaveBeenCalled();
    expect(mockOnClose).not.toHaveBeenCalled();
  });

  it('should close after confirmation when ESC is pressed and form is dirty', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true); // User confirms closing

    render(
      <TaskModal isOpen={true} onClose={mockOnClose} onSave={mockOnSave} />,
    );

    const titleInput = screen.getByLabelText(/Title/i);
    fireEvent.change(titleInput, { target: { value: 'New Task' } });

    fireEvent.keyDown(window, { key: 'Escape' });

    expect(mockOnClose).toHaveBeenCalled();
  });
});
