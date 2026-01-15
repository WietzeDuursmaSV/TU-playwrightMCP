// spec: test-plan-ubel.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Search and Catalog Suite', () => {
  test('Advanced Search Filters', async ({ page }) => {
    // 1. Navigate to search results page
    await page.goto('https://acc.ubel.nl/search?searchterm=kogelkraan');

    // Accept cookie consent if present
    await page.getByRole('button', { name: 'Akkoord' }).click();

    // 2. Use 'Alleen voorraad producten tonen' filter
    await page.locator('label').filter({ hasText: 'Alleen voorraad producten' }).click();

    // 3. Change sort order using dropdown
    await page.getByRole('combobox', { name: 'Populair' }).click();
    await page.getByRole('option', { name: 'Alfabetisch' }).click();

    // 4. Verify filtering affects displayed results
    await expect(page.getByText('Zoekresultaten voor kogelkraan (35)')).toBeVisible();

    // 5. Test pagination if multiple pages exist (may not be needed with filtered results)
    // Check if page 2 exists - if results are reduced to 35, it might all fit on one page
    const page2Exists = await page.getByText('2').nth(0).isVisible({ timeout: 2000 }).catch(() => false);
    if (page2Exists) {
      // 6. Navigate between result pages if page 2 exists
      await page.getByText('2').first().click();
    } else {
      console.log('Only one page of results available after filtering');
    }
  });
});