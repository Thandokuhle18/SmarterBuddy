import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../../src/App';
import { AppShell } from '../../src/components/layout/AppShell';
import { AuthLayout } from '../../src/components/layout/AuthLayout';
import { GlassCard } from '../../src/components/layout/GlassCard';

describe('shared v3 layouts', () => {
  it('renders AuthLayout brand, illustration and content slots', () => {
    render(
      <AuthLayout illustration={<svg aria-label="Book illustration" />}>
        <h1>Welcome content</h1>
      </AuthLayout>,
    );
    expect(screen.getByText('Smarter Buddy')).toBeVisible();
    expect(screen.getByLabelText('Book illustration')).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Welcome content' })).toBeVisible();
    expect(document.querySelectorAll('.auth-bubbles span')).toHaveLength(5);
    expect(document.querySelector('.auth-layout__curve--phone')).toBeInTheDocument();
  });

  it('renders AppShell navigation, greeting and child cards', () => {
    render(
      <MemoryRouter>
        <AppShell
          greeting="Sample greeting"
          navItems={[{ label: 'Home', href: '/', icon: 'home' }]}
        >
          <GlassCard>Sample glass content</GlassCard>
        </AppShell>
      </MemoryRouter>,
    );
    expect(screen.getByText('Sample greeting')).toBeVisible();
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Home' })).toBeVisible();
    expect(screen.getByText('Sample glass content').closest('.glass-card')).toBeInTheDocument();
  });

  it('shows the design preview route in development', () => {
    render(
      <MemoryRouter initialEntries={['/__design']}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'Keep building your skills.' })).toBeVisible();
    expect(screen.getByText('Topic progress')).toBeVisible();
  });

  it('keeps the design preview unavailable outside development mode', () => {
    vi.stubEnv('DEV', false);
    try {
      render(
        <MemoryRouter initialEntries={['/__design']}>
          <App />
        </MemoryRouter>,
      );
      expect(screen.getByRole('heading', { name: 'Learn smarter. Grow further.' })).toBeVisible();
    } finally {
      vi.unstubAllEnvs();
    }
  });
});
