import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ThemeToggle from '../components/ThemeToggle';
import * as useThemeHook from '../hooks/useTheme';

describe('ThemeToggle component', () => {
  it('should render toggle with correct text based on theme', () => {
    vi.spyOn(useThemeHook, 'useTheme').mockReturnValue({
      theme: 'light',
      toggleTheme: vi.fn(),
    });

    render(<ThemeToggle />);
    expect(screen.getByText('Dark Mode')).toBeDefined();
    expect(screen.getByText('🌙')).toBeDefined();
  });

  it('should show "Light Mode" when theme is dark', () => {
    vi.spyOn(useThemeHook, 'useTheme').mockReturnValue({
      theme: 'dark',
      toggleTheme: vi.fn(),
    });

    render(<ThemeToggle />);
    expect(screen.getByText('Light Mode')).toBeDefined();
    expect(screen.getByText('☀️')).toBeDefined();
  });

  it('should call toggleTheme when clicked', () => {
    const toggleTheme = vi.fn();
    vi.spyOn(useThemeHook, 'useTheme').mockReturnValue({
      theme: 'light',
      toggleTheme,
    });

    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole('button'));
    expect(toggleTheme).toHaveBeenCalled();
  });
});
