import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => ({
  test: {
    environment: 'node',
    include: ['tests/integration/**/*.test.ts'],
    sequence: { concurrent: false },
    env: loadEnv(mode, process.cwd(), 'VITE_'),
  },
}));
