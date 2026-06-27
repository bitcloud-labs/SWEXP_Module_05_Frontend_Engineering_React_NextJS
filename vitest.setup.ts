// Global test setup: extends Vitest's `expect` with jest-dom matchers
// (toBeInTheDocument, toHaveTextContent, toBeDisabled, toHaveAccessibleName, ...)
// and tears down the rendered DOM between tests.
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
});
