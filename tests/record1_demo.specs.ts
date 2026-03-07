import { test, expect } from '@playwright/test';

test('record1 codegen', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await page.getByText('Gmailफोटोसाइन इन').click();
  await page.goto('https://www.google.com/');
  await page.getByRole('combobox', { name: 'खोज्नुहोस्' }).click();
  await page.locator('path').nth(4).click();
  await page.locator('path').nth(4).click();
  await page.getByText('देवनागरी (फोनेटिक)').click();
  await page.getByRole('combobox', { name: 'खोज्नुहोस्' }).fill('');
  await page.locator('.vk-t-btn').click();
  await page.getByRole('button', { name: 'Google एपहरू' }).click();
  await page.getByRole('link', { name: 'साइन इन' }).click();
  await page.getByRole('button', { name: 'इमेल ठेगाना बिर्सनुभयो?' }).click();
  await page.locator('.VfPpkd-aPP78e').click();
  await page.locator('.VfPpkd-aPP78e').click();
  await page.locator('.VfPpkd-aPP78e').click();
  await page.getByRole('option', { name: '‪azərbaycan‬' }).click();
  await page.locator('.VfPpkd-aPP78e').click();
  await page.getByRole('option', { name: '‪English (United States)‬' }).click();
});