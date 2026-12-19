import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username-desktop').click();
  await page.getByTestId('username-desktop').fill('stand_user');
  await page.getByTestId('username-desktop').press('Tab');
  await page.getByTestId('toggle-password').click();
  await page.getByTestId('market-MX').click();
  await page.getByTestId('login-button-desktop').click();
  await expect(page.getByTestId('login-error')).toContainText('Invalid credentials');
});