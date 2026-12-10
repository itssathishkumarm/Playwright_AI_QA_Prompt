// Example only. Replace URL and route-specific expectations with verified app details.

import { test, expect } from './fixtures/accessibility-fixture';

test.describe('Accessibility smoke checks', () => {
  test('home page has no automatically detected violations in the configured rule set', async ({
    page,
    makeAxeBuilder,
  }, testInfo) => {
    await page.goto(process.env.BASE_URL ?? 'http://localhost:3000');

    const results = await makeAxeBuilder().analyze();

    await testInfo.attach('axe-accessibility-results', {
      body: JSON.stringify(results, null, 2),
      contentType: 'application/json',
    });

    expect(results.violations).toEqual([]);
  });

  test('navigation menu state has no automatically detected violations', async ({
    page,
    makeAxeBuilder,
  }) => {
    await page.goto(process.env.BASE_URL ?? 'http://localhost:3000');

    // Replace with the real accessible name and expected state in your app.
    const menuButton = page.getByRole('button', { name: 'Navigation Menu' });
    await menuButton.click();

    const menu = page.getByRole('navigation');
    await expect(menu).toBeVisible();

    const results = await makeAxeBuilder().include('nav').analyze();
    expect(results.violations).toEqual([]);
  });
});
