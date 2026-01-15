// spec: test-plan-ubel.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Search and Catalog Suite', () => {
  test('Basic Product Search Functionality', async ({ page }) => {
    // 1. Navigate to homepage
    await page.goto('https://acc.ubel.nl/home');

    // 2. Accept cookie consent if present
    await page.getByRole('button', { name: 'Akkoord' }).click();

    // 2. Type 'kogelkraan' in the search box
    await page.getByRole('textbox', { name: 'Zoek naar producten' }).fill('kogelkraan');

    // 3. Click the search button
    await page.getByRole('button').filter({ hasText: /^$/ }).click();

    // 4. Verify search results page loads
    // 5. Check search results header shows result count
    await expect(page.getByText('Zoekresultaten voor kogelkraan (212)')).toBeVisible();

    // 6. Verify product grid displays search results
    // 7. Check product cards show: image, name, article number, description
    await expect(page.getByText('TU nr.', { exact: false }).first()).toBeVisible();
    await expect(page.getByText('Messing vernikkelde kogelkraan').first()).toBeVisible();
  });
});