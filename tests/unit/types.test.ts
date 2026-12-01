import { describe, expect, it } from 'vitest';
import type { Database } from '../../src/types/database';

type Tables = Database['public']['Tables'];

describe('generated database types', () => {
  it('T-DB-8 includes every Phase 2 table and protected columns', () => {
    const tableNames: Array<keyof Tables> = [
      'learners',
      'consent_requests',
      'topics',
      'questions',
      'quiz_attempts',
      'lessons',
      'lesson_sessions',
      'lesson_completions',
      'goals',
      'careers',
      'login_attempts',
    ];
    const consentColumns: Array<keyof Tables['consent_requests']['Row']> = [
      'decision',
      'token_hash',
    ];
    const lessonColumns: Array<keyof Tables['lessons']['Row']> = [
      'min_study_seconds',
      'practice_answer',
    ];

    expect(tableNames).toHaveLength(11);
    expect(consentColumns).toContain('decision');
    expect(lessonColumns).toContain('min_study_seconds');
  });
});
