import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LevelBadge } from '../../src/components/LevelBadge';

describe('LevelBadge', () => {
  it.each(['Needs practice', 'Developing', 'Strong'] as const)(
    'shows an icon and the text for %s',
    (level) => {
      const { container } = render(<LevelBadge level={level} />);
      expect(screen.getByText(level)).toBeVisible();
      expect(container.querySelector('svg')).toBeInTheDocument();
    },
  );
});
