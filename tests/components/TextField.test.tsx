import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextField } from '../../src/components/TextField';

describe('TextField', () => {
  it('T-C-2 places a label above the control and announces errors', () => {
    render(<TextField label="Email" name="email" error="Enter a valid email address." />);
    expect(screen.getByLabelText('Email')).toBeVisible();
    expect(screen.getByText('Enter a valid email address.')).toBeVisible();
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input.parentElement).toHaveClass('field__control--error');
    input.focus();
    expect(input).toHaveFocus();
  });

  it('T-C-2 toggles password visibility', () => {
    render(<TextField label="Password" name="password" type="password" />);
    const input = screen.getByLabelText('Password');
    expect(input).toHaveAttribute('type', 'password');
    fireEvent.click(screen.getByRole('button', { name: 'Show password' }));
    expect(input).toHaveAttribute('type', 'text');
  });
});
