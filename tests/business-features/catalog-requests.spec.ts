// spec: test-plan-ubel-prod.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Business Features and Contact Integration', () => {
  test('Product Catalog and Brochure Requests', async ({ page }) => {
    // Navigate to 'Productgids aanvragen' section
    await page.goto('https://ubel.nl');
    
    // Accept cookies if present (handle case where cookie dialog might not appear)
    const cookieButton = page.getByRole('button', { name: 'Akkoord' });
    if (await cookieButton.isVisible({ timeout: 2000 })) {
      await cookieButton.click();
    }
    
    // Navigate to 'Productgids aanvragen' section using more robust locator
    await page.locator('text=Productgids aanvragen').first().click();
    
    // Wait for form to load
    await expect(page.getByRole('heading', { name: 'Productgids aanvragen' })).toBeVisible();
    
    // Test brochure request functionality
    await page.getByRole('textbox', { name: 'Bedrijfsnaam *' }).fill('Test Company BV');
    await page.getByRole('textbox', { name: 'Voorletter *' }).fill('J');
    await page.getByRole('textbox', { name: 'Achternaam *' }).fill('Tester');
    await page.getByRole('textbox', { name: 'Postcode *' }).fill('1234AB');
    await page.getByRole('textbox', { name: 'Huisnummer *' }).fill('123');
    await page.getByRole('textbox', { name: 'Straat *' }).fill('Test Street');
    await page.getByRole('textbox', { name: 'Vestigingsplaats *' }).fill('Amsterdam');
    await page.getByRole('textbox', { name: 'E-mailadres *' }).fill('test@testcompany.nl');
    
    // Verify catalog request process
    await page.getByRole('combobox', { name: '1' }).click();
    await page.getByRole('option', { name: '2' }).click();
    
    // Verify that the submit button is visible and properly labeled
    await expect(page.getByRole('button', { name: 'AANVRAAG VERSTUREN' })).toBeVisible();
    
    // Navigate to main navigation 'Brochures' section using navigation menu
    await page.getByRole('navigation').getByText('Brochures').click();
    
    // Wait for brochures page to load
    await expect(page.getByRole('heading', { name: 'Brochures' })).toBeVisible();
    
    // Test access to product documentation - use more specific locators
    await expect(page.getByRole('link', { name: 'Corporate brochure' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Productgids' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Vloerverwarming' })).toBeVisible();
    
    // Test download availability for product literature
    await page.getByRole('link', { name: 'Corporate brochure' }).click();
    await page.getByRole('link', { name: 'Warmtewisselaars' }).click();
  });
});