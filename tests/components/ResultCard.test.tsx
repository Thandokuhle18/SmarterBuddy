import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { ResultCard } from '../../src/features/progress/ResultCard';

it('shows the latest score, level and previous score without averaging', () => {
  render(
    <ResultCard
      result={{
        topicId: 't',
        title: 'Linear equations',
        subject: 'Maths',
        grade: 10,
        latestScore: 70,
        previousScore: 50,
        level: 'Developing',
      }}
    />,
  );
  expect(screen.getByText('70%')).toBeVisible();
  expect(screen.getByText('Previous: 50%')).toBeVisible();
  expect(screen.getByText('Developing')).toBeVisible();
});
