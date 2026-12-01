import tsParser from 'typescript-eslint';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import smarterBuddy from './scripts/eslint-plugin-smarterbuddy.js';

export default [
  { ignores: ['dist/**', 'coverage/**', 'node_modules/**', 'supabase/.temp/**'] },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { parser: tsParser.parser, parserOptions: { ecmaFeatures: { jsx: true } } },
    plugins: {
      '@typescript-eslint': tsParser.plugin,
      'jsx-a11y': jsxA11y,
      smarterbuddy: smarterBuddy,
    },
    rules: {
      ...jsxA11y.configs.recommended.rules,
      '@typescript-eslint/no-explicit-any': 'error',
      'max-lines': ['error', { max: 300, skipBlankLines: false, skipComments: false }],
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-console': ['error', { allow: ['warn', 'error'] }],
      'smarterbuddy/no-dangerous-html': 'error',
      'smarterbuddy/no-wildcard-select': 'error',
    },
  },
];
