import '@testing-library/jest-dom/vitest';
import '../apps/ui/src/i18n';
import { cleanup, configure } from '@testing-library/react';
import { afterEach } from 'vitest';

// findBy and waitFor give up after 1 s, which a page's first render can take on a
// busy CI runner. They still return as soon as what they wait for shows
configure({ asyncUtilTimeout: 5_000 });

afterEach(() => {
  cleanup();
});
