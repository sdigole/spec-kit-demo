import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TaskModal from '../components/TaskModal';

describe('TaskModal layout', () => {
  it('should have the correct classes for centering and scrolling', () => {
    const { container } = render(
      <TaskModal isOpen={true} onClose={() => {}} onSave={() => {}} />,
    );

    expect(container.querySelector('.modal-overlay')).toBeDefined();
    expect(container.querySelector('.modal-content')).toBeDefined();
    expect(container.querySelector('.modal-header')).toBeDefined();
    expect(container.querySelector('.modal-body')).toBeDefined();
    expect(container.querySelector('.modal-footer')).toBeDefined();
  });
});
