import { beforeEach, expect, it, vi } from 'vitest';

const { createRoot, render } = vi.hoisted(() => ({
  createRoot: vi.fn(),
  render: vi.fn(),
}));

vi.mock('react-dom/client', () => ({ createRoot }));

beforeEach(() => {
  document.body.innerHTML = '<div id="root"></div>';
  createRoot.mockReturnValue({ render });
  render.mockClear();
  createRoot.mockClear();
});

it('sets v3 tokens and mounts the application root', async () => {
  vi.resetModules();
  await import('../../src/main');

  expect(createRoot).toHaveBeenCalledWith(document.getElementById('root'));
  expect(render).toHaveBeenCalledOnce();
  expect(document.documentElement.style.getPropertyValue('--sb-forest-900')).toBe('#1C3326');
  expect(document.documentElement.style.getPropertyValue('--sb-font-size-hero')).toBe('60px');
  expect(document.documentElement.style.getPropertyValue('--sb-size-button')).toBe('44px');
});
