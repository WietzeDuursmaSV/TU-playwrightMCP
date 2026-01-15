// spec: test-plan-ubel.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Homepage and Navigation Suite', () => {
  test('Quick Product Finder Functionality', async ({ page }) => {
    // 1. Navigate to homepage
    await page.goto('https://acc.ubel.nl/home');
    
    // 2. Accept cookie consent if present
    const cookieButton = page.getByRole('button', { name: 'Akkoord' });
    if (await cookieButton.isVisible()) {
      await cookieButton.click();
    }
    
    // 2. Locate 'Snel een artikel vinden' section
    await expect(page.getByText('Snel een artikel vinden')).toBeVisible();
    
    // 3. Click on 'Selecteer een categorie' dropdown
    await page.getByRole('combobox', { name: 'Selecteer een categorie' }).click();
    
    // 4. Select any category from the dropdown
    await page.getByRole('option', { name: 'Afsluiters', exact: true }).click();
    
    // 5. Click on 'Selecteer een applicatie' dropdown
    await page.getByRole('combobox', { name: 'Selecteer een applicatie' }).click();
    
    // 6. Select any application from the dropdown
    await page.getByRole('option', { name: 'CV en Koeling (GKW)' }).click();
    
    // 7. Click 'PRODUCTEN TONEN' button
    await page.getByRole('button', { name: 'PRODUCTEN TONEN' }).click();
    
    // Verify navigation to filtered product results page
    await expect(page).toHaveURL(/.*categories\/afsluiters.*filterId=.*/);
    await expect(page).toHaveTitle('Ubel | Assortiment');
    
    // Verify results page shows products matching selected filters
    await expect(page.getByRole('heading', { name: 'Afsluiters', level: 1 })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Applicatie/ })).toBeVisible();
    
    // Verify filtering controls are available
    await expect(page.getByRole('checkbox', { name: 'Alleen voorraad producten tonen' })).toBeVisible();
  });
});