import '@testing-library/jest-dom/vitest';
import { cleanup, configure } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

// Lazy page modules are transformed on first use, which is slow on a busy machine.
configure({ asyncUtilTimeout: 5000 });

beforeEach(() => {
  // Not implemented by jsdom.
  vi.stubGlobal('scrollTo', vi.fn());
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  // Any request a test didn't plan for is a bug: nothing may reach the real network.
  vi.stubGlobal('fetch', vi.fn((url) => Promise.reject(new Error(`Unexpected request: ${url}`))));
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});
