import { describe, expect, it } from 'vitest';
import { ESLint } from 'eslint';

describe('restricted source patterns', () => {
  const eslint = new ESLint({ cwd: process.cwd() });
  const lintText = async (source: string, filePath = 'src/example.tsx') => {
    const [result] = await eslint.lintText(source, { filePath });
    return result?.messages ?? [];
  };

  it.each([
    ['any', 'const value: any = 1;'],
    ['dangerouslySetInnerHTML', '<div dangerouslySetInnerHTML={{ __html: value }} />'],
    ['console.log', 'console.log(value);'],
    ["select('*')", "client.from('lessons').select('*');"],
  ])(
    'T-SETUP-5 rejects %s in src files',
    async (_rule, source) => {
      expect(await lintText(source)).not.toHaveLength(0);
    },
    15000,
  );

  it('T-SETUP-5 rejects a source file over 300 lines', async () => {
    expect(
      await lintText(Array(301).fill('const value = 1;').join('\n'), 'src/example.ts'),
    ).not.toHaveLength(0);
  });

  it('T-SETUP-5 allows the same patterns outside src', async () => {
    expect(await lintText('console.log("ok");', 'scripts/example.ts')).toHaveLength(0);
  });
});
