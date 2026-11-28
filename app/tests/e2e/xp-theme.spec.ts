import { expect, test, type Page } from '@playwright/test';
import { desktopFixture, openSettings } from './desktop-fixture';

// Telegram Drive XP: the Windows XP theme is the desktop default and can always be
// reached again from the light/dark toggle (sign-in screen and More menu) and Themes.
const html = (page: Page) => page.locator('html');

test('desktop starts in the Windows XP theme with the XP title bar', async ({ page }) => {
  await desktopFixture(page);
  await page.goto('/');
  await expect(page.getByText('Holiday folder photo.jpg', { exact: true })).toBeVisible({ timeout: 30_000 });
  await expect(html(page)).toHaveClass(/\bxp\b/);
  await expect(page.getByRole('banner').getByRole('button', { name: 'Close window', exact: true })).toBeVisible();
});

test('sign-in theme toggle cycles XP, dark, light and back to XP', async ({ page }) => {
  await desktopFixture(page, { signedOut: true });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: /^Switch to /, exact: false });
  await expect(toggle).toBeVisible({ timeout: 30_000 });
  await expect(html(page)).toHaveClass(/\bxp\b/);

  await toggle.click();
  await expect(html(page)).not.toHaveClass(/\bxp\b/);
  await expect(html(page)).toHaveClass(/\bdark\b/);

  await toggle.click();
  await expect(html(page)).toHaveClass(/\blight\b/);
  await expect(toggle).toHaveAttribute('aria-label', 'Switch to Windows XP theme');

  await toggle.click();
  await expect(html(page)).toHaveClass(/\bxp\b/);
  await page.reload();
  await expect(html(page)).toHaveClass(/\bxp\b/);
});

test('More menu theme item returns to XP and Themes lists Windows XP', async ({ page }) => {
  await desktopFixture(page);
  await page.goto('/');
  await expect(page.getByText('Holiday folder photo.jpg', { exact: true })).toBeVisible({ timeout: 30_000 });
  const more = page.getByRole('button', { name: 'Preferences', exact: true });

  for (const item of ['Dark Mode', 'Light Mode']) {
    await more.click();
    await page.getByRole('menu').getByRole('button', { name: item, exact: true }).click();
    await expect(html(page)).not.toHaveClass(/\bxp\b/);
  }
  await more.click();
  await page.getByRole('menu').getByRole('button', { name: 'Windows XP theme', exact: true }).click();
  await expect(html(page)).toHaveClass(/\bxp\b/);

  await more.click();
  await page.getByRole('menu').getByRole('button', { name: 'Dark Mode', exact: true }).click();
  await openSettings(page);
  await page.getByRole('button', { name: 'Themes', exact: true }).click();
  await page.getByRole('button', { name: /Windows XP/ }).first().click();
  await expect(html(page)).toHaveClass(/\bxp\b/);
});
