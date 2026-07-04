import { test, expect } from '@playwright/test';

test.describe('Login and Dashboard Verification', () => {

  test.skip('should not allow login with invalid credentials', async ({ page }) => {
    // Increased timeout for navigation to handle slow site loading
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { timeout: 60000 });
    await page.getByPlaceholder('Username').fill('invalid_user');
    await page.getByPlaceholder('Password').fill('invalid_password');
    await page.getByRole('button', { name: 'Login' }).click();

    const errorMessage = page.locator('.oxd-alert-content-text');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toHaveText('Invalid credentials');
  });

  test('should allow a user to log in successfully', async ({ page }) => {
    // Increased timeout for navigation
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { timeout: 60000 });

    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    // Wait for the dashboard URL to appear, giving it more time
    await expect(page).toHaveURL(/.*dashboard/, { timeout: 15000 });
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('should display main menu functions after successful login', async ({ page }) => {
    // Increased timeout for navigation
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { timeout: 60000 });

    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    // Wait for the dashboard URL to appear
    await expect(page).toHaveURL(/.*dashboard/, { timeout: 15000 });

    // Now, verify all the main menu items are visible
    await expect(page.getByRole('link', { name: 'Admin' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'PIM' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Leave' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Time' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Recruitment' })).toBeVisible();
  });

});
