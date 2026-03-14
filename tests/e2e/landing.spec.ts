import { test, expect } from '@playwright/test';

test('landing page renders', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.locator('header').getByText('OT Guardian', { exact: true })
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'Open dashboard' })).toBeVisible();
});
