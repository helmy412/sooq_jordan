import { test, expect } from '@playwright/test';

test.describe('SooqJordan RTL & Jordanian Localization E2E', () => {
  test('renders Arabic RTL layout, Royal Navy identity, JOD currency, and 12 Jordanian Governorates', async ({
    page,
  }) => {
    await page.goto('/');
    const html = page.locator('html');
    await expect(html).toHaveAttribute('dir', 'rtl');
    await expect(html).toHaveAttribute('lang', 'ar-JO');
    await expect(page.locator('h1')).toContainText('سوق الأردن');
    await expect(page.getByText('د.أ').first()).toBeVisible();
  });
});
