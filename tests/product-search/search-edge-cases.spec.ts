// spec: test-plan-ubel.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Search and Catalog Suite', () => {
  test('Empty Search and Error Handling', async ({ page }) => {
    // 1. Navigate to homepage
    await page.goto('https://acc.ubel.nl/home');

    // Accept cookie consent if present
    await page.getByRole('button', { name: 'Akkoord' }).click();

    // 1. Attempt search with empty search box
    await page.getByRole('button').filter({ hasText: /^$/ }).click();

    // 2. Search for non-existent product 'xyz123nonexistent'
    await page.getByRole('textbox', { name: 'Zoek naar producten' }).fill('xyz123nonexistent');
    await page.getByRole('button').filter({ hasText: /^$/ }).click();

    // Verify no results scenario displays appropriate message
    await expect(page.getByText('Oeps...')).toBeVisible();
    await expect(page.getByText('Helaas heeft uw zoekopdracht geen direct resultaat opgebracht')).toBeVisible();

    // 3. Search with special characters and symbols
    await page.getByRole('textbox', { name: 'Zoek naar producten' }).fill('@#$%^&*()');
    await page.getByRole('button').click();

    // Verify special characters don't break search functionality
    await expect(page.getByText('Zoekresultaten voor @#$%^&*()')).toBeVisible();
  });
});