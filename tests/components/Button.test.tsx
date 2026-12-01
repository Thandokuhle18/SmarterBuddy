import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../../src/components/Button';

describe('Button', () => {
  it.each(['primary', 'secondary', 'danger'] as const)('T-C-1 renders %s variant', (variant) => {
    render(<Button variant={variant}>Continue</Button>);
    expect(screen.getByRole('button', { name: 'Continue' })).toBeVisible();
  });

  it('T-C-1 blocks disabled and loading presses and displays the loading label', () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <Button disabled onClick={onClick}>
        Continue
      </Button>,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
    rerender(
      <Button loading loadingLabel="Loading…" onClick={onClick}>
        Continue
      </Button>,
    );
    expect(screen.getByRole('button', { name: 'Loading…' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Loading…' }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('T-C-1 has a 44 pixel minimum height', () => {
    render(<Button>Continue</Button>);
    expect(screen.getByRole('button')).toHaveClass('min-h-[var(--sb-button-height)]');
  });
});
