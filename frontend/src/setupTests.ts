import '@testing-library/jest-dom';
import { vi } from 'vitest';

vi.mock('focus-trap-react', () => ({
  FocusTrap: ({ children }: { children: React.ReactNode }) => children,
}));
