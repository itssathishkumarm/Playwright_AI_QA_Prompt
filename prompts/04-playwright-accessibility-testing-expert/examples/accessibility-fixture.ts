// Example reusable axe fixture.
// Confirm the selected tags are supported by the axe-core version in your lockfile.

import { test as base, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

type AccessibilityFixtures = {
  makeAxeBuilder: () => AxeBuilder;
};

export const test = base.extend<AccessibilityFixtures>({
  makeAxeBuilder: async ({ page }, use) => {
    const makeAxeBuilder = () =>
      new AxeBuilder({ page })
        .withTags([
          'wcag2a',
          'wcag2aa',
          'wcag21a',
          'wcag21aa',
        ]);

    await use(makeAxeBuilder);
  },
});

export { expect };
