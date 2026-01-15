// spec: test-plan-ubel.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Homepage and Navigation Suite', () => {
  test('Footer Information and Links', async ({ page }) => {
    // 1. Navigate to homepage
    await page.goto('https://acc.ubel.nl/home');

    // 2. Accept cookie consent if present
    await page.getByRole('button', { name: 'Akkoord' }).click();

    // 2. Scroll to page footer
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    // 3. Verify company contact information section
    await expect(page.locator('footer').getByText('Ubel', { exact: true })).toBeVisible();

    // Verify company address in footer
    await expect(page.getByText('Morseltoven 14, 7621 HB Borne')).toBeVisible();

    // Verify footer phone number link
    await expect(page.getByRole('link', { name: 'T: (074) 243 53 34' })).toBeVisible();

    // Verify footer email link
    await expect(page.getByRole('link', { name: 'E: ubel@ubel.nl' })).toBeVisible();

    // 4. Check 'Ons bedrijf' section with: Nieuws, Over ons, Medewerkers, Contact
    await expect(page.locator('footer').getByText('Ons bedrijf')).toBeVisible();

    // Verify Ons bedrijf section contains required links using exact matches within the section
    const onsBedrijfSection = page.locator('footer').getByText('Ons bedrijf').locator('..');
    await expect(onsBedrijfSection.getByText('Nieuws', { exact: true })).toBeVisible();
    await expect(onsBedrijfSection.getByText('Over ons', { exact: true })).toBeVisible();
    await expect(onsBedrijfSection.getByText('Medewerkers', { exact: true })).toBeVisible();
    await expect(onsBedrijfSection.getByText('Contact', { exact: true })).toBeVisible();

    // 5. Check 'Specialismen' section with relevant links
    await expect(page.locator('footer').getByText('Specialismen', { exact: true })).toBeVisible();

    // Verify Specialismen section contains relevant links
    await expect(page.locator('footer').getByText('De specialismen van Ubel')).toBeVisible();

    // Verify Specialismen section contains reference projects link
    await expect(page.locator('footer').getByText('Referentieprojecten')).toBeVisible();

    // 6. Check 'Online service' section with service links
    await expect(page.locator('footer').getByText('Online service')).toBeVisible();

    // Verify Online service section contains quote request link
    await expect(page.locator('footer').getByText('Offerte aanvragen')).toBeVisible();

    // Verify Online service section contains product guide request link
    await expect(page.locator('footer').getByText('Productgids aanvragen')).toBeVisible();

    // Verify newsletter subscription link
    await expect(page.locator('footer').getByRole('link', { name: 'Inschrijven nieuwsbrief' })).toBeVisible();

    // Verify client registration link
    await expect(page.locator('footer').getByRole('link', { name: 'Registreren als klant' })).toBeVisible();

    // 7. Verify social media links (Twitter, Facebook, LinkedIn)
    const socialMediaLinks = page.locator('footer').getByRole('link', { name: 'Twitter' });
    
    // Verify all three social media links are visible
    await expect(socialMediaLinks).toHaveCount(3);
    await expect(socialMediaLinks.nth(0)).toBeVisible();
    await expect(socialMediaLinks.nth(1)).toBeVisible();
    await expect(socialMediaLinks.nth(2)).toBeVisible();

    // Verify the links have correct URLs
    await expect(socialMediaLinks.nth(0)).toHaveAttribute('href', 'https://twitter.com/ubel_appendages');
    await expect(socialMediaLinks.nth(1)).toHaveAttribute('href', 'https://www.facebook.com/ubelappendages/');
    await expect(socialMediaLinks.nth(2)).toHaveAttribute('href', 'https://www.linkedin.com/company/ubel/');

    // 8. Check copyright notice and legal links
    await expect(page.locator('footer').getByText('© 2026 Ubel. All rights reserved.')).toBeVisible();

    // Verify Cookiebeleid link in footer
    await expect(page.locator('footer').getByText('Cookiebeleid', { exact: true }).first()).toBeVisible();

    // Verify Compliance link in footer
    await expect(page.locator('footer').getByRole('link', { name: 'Compliance' })).toBeVisible();

    // Verify Privacy statement link in footer
    await expect(page.locator('footer').getByRole('link', { name: 'Privacy statement' })).toBeVisible();

    // Verify compliance link has correct URL
    await expect(page.locator('footer').getByRole('link', { name: 'Compliance' })).toHaveAttribute('href', 'https://accept.ocp.technischeunie.nl/categorie/compliance');

    // Verify company benefits in footer - complete package
    await expect(page.locator('footer').getByText('Uitgebreid en compleet pakket')).toBeVisible();

    // Verify company benefits - technical knowledge
    await expect(page.locator('footer').getByText('Specifieke technische kennis')).toBeVisible();

    // Verify company benefits - personal approach
    await expect(page.locator('footer').getByText('Persoonlijke benadering')).toBeVisible();

    // Verify company benefits - design advice
    await expect(page.locator('footer').getByText('Advies in de ontwerpfase')).toBeVisible();
  });
});