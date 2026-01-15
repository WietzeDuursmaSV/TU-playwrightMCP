// spec: test-plan-ubel.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Homepage and Navigation Suite', () => {
  test('Homepage Loading and Basic Elements', async ({ page }) => {
    // 1. Navigate to https://acc.ubel.nl/home
    await page.goto('https://acc.ubel.nl/home');
    
    // Verify page loads successfully with title 'Ubel | Home'
    await expect(page).toHaveTitle('Ubel | Home');
    
    // 2. Accept cookie consent if present
    const cookieButton = page.getByRole('button', { name: 'Akkoord' });
    if (await cookieButton.isVisible()) {
      await cookieButton.click();
    }
    
    // 3. Verify the main navigation menu contains: Home, Assortiment, Ons bedrijf, Specialismen, Nieuws, Brochures, Informatie
    const navigation = page.getByRole('navigation').first();
    await expect(navigation.getByText('Home')).toBeVisible();
    await expect(navigation.getByText('Assortiment')).toBeVisible();
    await expect(navigation.getByText('Ons bedrijf')).toBeVisible();
    await expect(navigation.getByText('Specialismen')).toBeVisible();
    await expect(navigation.getByText('Nieuws')).toBeVisible();
    await expect(navigation.getByText('Brochures')).toBeVisible();
    await expect(navigation.getByText('Informatie')).toBeVisible();
    
    // 4. Verify header contains phone number (0742 435 334) and email (ubel@ubel.nl)
    const headerBanner = page.getByRole('banner');
    const phoneLink = headerBanner.getByRole('link', { name: '0742 435 334' });
    await expect(phoneLink).toBeVisible();
    await expect(phoneLink).toHaveAttribute('href', 'tel:0742435334');
    
    const emailLink = headerBanner.getByRole('link', { name: 'ubel@ubel.nl' });
    await expect(emailLink).toBeVisible();
    await expect(emailLink).toHaveAttribute('href', 'mailto:ubel@ubel.nl');
    
    // 5. Verify search box is present with placeholder 'Zoek naar producten'
    const searchBox = page.getByRole('textbox', { name: 'Zoek naar producten' });
    await expect(searchBox).toBeVisible();
    await expect(searchBox).toHaveAttribute('placeholder', 'Zoek naar producten');
    
    // 6. Verify shopping cart icon is present and shows '0' initially
    const cartIcon = page.locator('[class*="cart"]').getByText('0').first();
    await expect(cartIcon).toBeVisible();
    
    // 7. Verify company logo is present and clickable
    const logo = page.getByRole('img', { name: 'Ubel' });
    await expect(logo).toBeVisible();
    
    // Test logo clickability - should stay on homepage
    const currentUrl = page.url();
    await logo.click();
    await expect(page).toHaveURL(currentUrl);
  });
});