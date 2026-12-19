import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://omnipizza-frontend.onrender.com/');
  await page.getByTestId('user-locked_out_user').click();
  await page.getByTestId('market-MX').click();
  await page.getByTestId('login-button-desktop').click();
  await expect(page.getByTestId('login-error')).toBeVisible();
});