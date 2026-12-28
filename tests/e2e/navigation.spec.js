import { expect, test } from '@playwright/test';

test('navigates through all three pages in the static build', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { name: 'راهنمای CI/CD' })).toBeVisible();

  const nav = page.getByRole('navigation', { name: 'ناوبری اصلی' });
  await nav.getByRole('link', { name: 'پایپ‌لاین' }).click();
  await expect(page).toHaveURL(/#\/pipeline$/);
  await expect(page.getByRole('heading', { name: 'مراحل پایپ‌لاین' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Lint و تست‌ها' })).toBeVisible();

  await nav.getByRole('link', { name: 'استقرار' }).click();
  await expect(page).toHaveURL(/#\/deployment$/);
  await expect(page.getByRole('heading', { name: 'استقرار و بازگشت' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Rollback' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'استقرار و بازگشت' })).toBeVisible();

  await nav.getByRole('link', { name: 'خانه' }).click();
  await expect(page).toHaveURL(/#\/$/);
  await expect(page.getByRole('heading', { name: 'راهنمای CI/CD' })).toBeVisible();
});
