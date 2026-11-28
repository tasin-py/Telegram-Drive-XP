import { expect, test } from '@playwright/test';
import { desktopFixture, nativeCalls } from './desktop-fixture';

// Telegram Drive XP: a file over Telegram's 2 GB limit is stored as numbered
// parts. The fixture lists three parts; the native split/join itself runs in
// the Rust backend and needs a real Telegram account to exercise end to end.
test('a file stored in parts shows as one file, opens via download, and deletes as one', async ({ page }) => {
  await desktopFixture(page, { splitFile: true });
  await page.goto('/');
  await expect(page.getByText('Holiday folder photo.jpg', { exact: true })).toBeVisible({ timeout: 30_000 });
  await page.getByRole('group', { name: 'Photos', exact: true }).click();

  const row = page.getByRole('group', { name: 'Big Movie.mkv', exact: true });
  await expect(row).toBeVisible();
  await expect(row).toContainText('3 parts');
  await expect(page.getByText(/\.tdsplit-/)).toHaveCount(0);

  await row.click({ button: 'right' });
  await page.getByRole('button', { name: /^(Play|Preview|Open)$/ }).click();
  await expect(page.getByText('"Big Movie.mkv" is stored in 3 parts. Download it to open it; the parts are joined back automatically.', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Download', exact: true }).last()).toBeVisible();
  expect(await nativeCalls(page, 'cmd_get_stream_info')).toHaveLength(0);

  await row.click({ button: 'right' });
  await page.getByRole('button', { name: 'Delete', exact: true }).click();
  await page.getByRole('dialog', { name: 'Delete File', exact: true }).getByRole('button', { name: 'Delete', exact: true }).click();
  await expect.poll(async () => (await nativeCalls(page, 'cmd_delete_file')).length).toBe(1);
  expect((await nativeCalls(page, 'cmd_delete_file'))[0].args).toMatchObject({ messageId: 61 });
  await expect(row).toHaveCount(0);
  await expect(page.getByText(/Big Movie\.mkv/)).toHaveCount(0);
});
