import { beforeEach, describe, expect, it, vi } from 'vitest';

const store = vi.hoisted(() => ({ from: vi.fn() }));
vi.mock('../../src/lib/supabase', () => ({ supabase: { from: store.from } }));
import { getCareer, getCareers } from '../../src/features/careers/api';

function chain(result: { data?: unknown; error?: unknown }) {
  const value: Record<string, unknown> = {};
  for (const method of ['select', 'eq', 'order']) value[method] = vi.fn(() => value);
  value.maybeSingle = vi.fn(() => Promise.resolve(result));
  value.then = (resolve: (result: unknown) => unknown, reject?: (reason: unknown) => unknown) =>
    Promise.resolve(result).then(resolve, reject);
  return value;
}

describe('careers API', () => {
  beforeEach(() => store.from.mockReset());
  it('returns only published career cards', async () => {
    store.from.mockReturnValueOnce(
      chain({
        data: [
          {
            id: 'c',
            title: 'Developer',
            field: 'Technology',
            description: 'Builds apps.',
            last_verified_at: '2026-10-20',
          },
        ],
      }),
    );
    await expect(getCareers()).resolves.toEqual([
      {
        id: 'c',
        title: 'Developer',
        field: 'Technology',
        description: 'Builds apps.',
        lastVerifiedAt: '2026-10-20',
      },
    ]);
  });
  it('returns empty catalogue and surfaces query errors', async () => {
    store.from.mockReturnValueOnce(chain({ data: null }));
    await expect(getCareers()).resolves.toEqual([]);
    const failure = new Error('failed');
    store.from.mockReturnValueOnce(chain({ error: failure }));
    await expect(getCareers()).rejects.toBe(failure);
  });
  it('loads complete details or reports a removed career and query errors', async () => {
    store.from.mockReturnValueOnce(
      chain({
        data: {
          id: 'c',
          title: 'Developer',
          field: 'Technology',
          description: 'Builds apps.',
          responsibilities: 'Builds software.',
          relevant_subjects: 'Maths',
          qualifications: 'Degree',
          alternative_routes: null,
          source_url: 'https://example.org',
          last_verified_at: '2026-10-20',
        },
      }),
    );
    await expect(getCareer('c')).resolves.toMatchObject({
      relevantSubjects: 'Maths',
      alternativeRoutes: null,
      sourceUrl: 'https://example.org',
    });
    store.from.mockReturnValueOnce(chain({ data: null }));
    await expect(getCareer('removed')).resolves.toBeNull();
    const failure = new Error('failed');
    store.from.mockReturnValueOnce(chain({ error: failure }));
    await expect(getCareer('c')).rejects.toBe(failure);
  });
});
