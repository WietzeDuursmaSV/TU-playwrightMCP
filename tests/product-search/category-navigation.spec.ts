// spec: test-plan-ubel.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Search and Catalog Suite', () => {
  test('Product Category Navigation', async ({ page }) => {
    // 1. Navigate to homepage
    await page.goto('https://acc.ubel.nl/home');

    // 2. Accept cookie consent if present
    await page.getByRole('button', { name: 'Akkoord' }).click();

    // 2. Hover over 'Assortiment' in main navigation
    await page.getByText('Assortiment', { exact: true }).hover();

    // 3. Verify category dropdown menu appears
    await expect(page.getByRole('link', { name: 'Afsluiters', exact: true })).toBeVisible();

    // 4. Click on 'Afsluiters' category
    await page.getByRole('link', { name: 'Afsluiters', exact: true }).click();

    // 5. Verify category page loads with breadcrumbs
    await expect(page.getByRole('link', { name: 'Home' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Assortiment' })).toBeVisible();
    await expect(page.getByText('Assortiment', { exact: true }).last()).toBeVisible();

    // 6. Check 'Alleen voorraad producten tonen' checkbox functionality
    await expect(page.getByRole('checkbox', { name: 'Alleen voorraad producten tonen' })).toBeVisible();

    // 7. Verify sort dropdown options
    await expect(page.getByRole('combobox', { name: 'Populair' })).toBeVisible();
  });
});