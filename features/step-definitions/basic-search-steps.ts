import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ICustomWorld } from '../support/world';

When('I search for {string}', async function (this: ICustomWorld, searchTerm: string) {
    // Find the search input field and fill it with the search term
    const searchInput = this.page!.getByRole('textbox', { name: 'Zoek naar producten' });
    await searchInput.fill(searchTerm);
    
    // Click the search button (filter by empty text content)
    const searchButton = this.page!.getByRole('button').filter({ hasText: /^$/ });
    await searchButton.click();
});

Then('I should see search results page', async function (this: ICustomWorld) {
    // Wait for the search results page to load
    await this.page!.waitForURL(/.*\/search.*/);
});

Then('I should see the search results header with count {string}', async function (this: ICustomWorld, expectedCount: string) {
    // Check if the search results header with the expected count is visible
    const searchResultsHeader = this.page!.getByText(`Zoekresultaten voor kogelkraan (${expectedCount})`);
    await expect(searchResultsHeader).toBeVisible();
});

Then('I should see search results for {string}', async function (this: ICustomWorld, searchTerm: string) {
    // Check if search results are displayed for the given search term
    const searchResultsText = this.page!.getByText(`Zoekresultaten voor ${searchTerm}`, { exact: false });
    await expect(searchResultsText).toBeVisible();
});

Then('I should see product cards with all required information', async function (this: ICustomWorld) {
    // Verify that product cards contain the required information:
    // - Article/TU number
    // - Product name/description
    
    // Check for TU number (article number)
    const tuNumber = this.page!.getByText('TU nr.', { exact: false }).first();
    await expect(tuNumber).toBeVisible();
    
    // Check for product name/description
    const productName = this.page!.getByText('Messing vernikkelde kogelkraan').first();
    await expect(productName).toBeVisible();
});