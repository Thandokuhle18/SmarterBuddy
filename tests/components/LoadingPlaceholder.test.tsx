import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { LoadingPlaceholder } from '../../src/components/LoadingPlaceholder';

it('T-C-7 renders accessible grey content placeholders', () => {
  const { container } = render(<LoadingPlaceholder />);
  expect(container.querySelector('[aria-busy="true"]')).toBeInTheDocument();
  const placeholder = container.querySelector('.loading-placeholder__line');
  expect(placeholder).toHaveClass('bg-[var(--sb-border)]');
  expect(placeholder).not.toHaveClass('bg-gray-200');
});
