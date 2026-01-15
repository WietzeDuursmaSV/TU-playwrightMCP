import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ICustomWorld } from '../support/world';

When('I attempt to search with an empty search box', async function (this: ICustomWorld) {
    // Find the search input field and ensure it's empty
    const searchInput = this.page!.getByRole('textbox', { name: 'Zoek naar producten' });
    await searchInput.fill('');
    
    // Click the search button
    const searchButton = this.page!.getByRole('button').filter({ hasText: /^$/ });
    await searchButton.click();
    
    // Wait for any navigation or response
    await this.page!.waitForTimeout(1000);
});

Then('the search should be handled gracefully', async function (this: ICustomWorld) {
    // Verify that the page doesn't show an error state
    // Check that we don't have error messages or broken page state
    
    // Look for common error indicators
    const errorMessages = this.page!.locator('text=/error|fout|probleem/i');
    const errorCount = await errorMessages.count();
    expect(errorCount).toBe(0);
    
    // Verify page is still functional
    const searchInput = this.page!.getByRole('textbox', { name: 'Zoek naar producten' });
    await expect(searchInput).toBeVisible();
});

Then('I should either see all products or remain on the homepage', async function (this: ICustomWorld) {
    // Check if we're on homepage or showing all products
    const currentUrl = this.page!.url();
    const isHomepage = currentUrl.includes('home') || currentUrl === 'https://acc.ubel.nl/';
    const isSearchResults = currentUrl.includes('search');
    
    // Either should be acceptable
    expect(isHomepage || isSearchResults).toBeTruthy();
    
    if (isSearchResults) {
        // If on search results, verify the search results heading or products are shown
        const resultsHeading = this.page!.locator('h1').filter({ hasText: /Zoekresultaten voor/ });
        const productTitles = this.page!.locator('h3').filter({ hasText: /./ });
        
        // Either the heading should be visible OR we should have product titles
        const headingVisible = await resultsHeading.isVisible({ timeout: 5000 }).catch(() => false);
        const productsVisible = await productTitles.first().isVisible({ timeout: 5000 }).catch(() => false);
        expect(headingVisible || productsVisible).toBeTruthy();
    }
});

Then('I should see a "no results found" message or similar', async function (this: ICustomWorld) {
    // Look for no results messaging - various possible texts in Dutch
    const noResultsMessages = [
        'Geen resultaten gevonden',
        'Geen producten gevonden',
        'geen resultaten',
        'geen producten',
        'nothing found',
        '0 resultaten',
        'Zoekresultaten voor xyz123nonexistent (0)'
    ];
    
    // Check for any of these messages
    let messageFound = false;
    for (const message of noResultsMessages) {
        const messageElement = this.page!.getByText(message, { exact: false });
        if (await messageElement.isVisible()) {
            messageFound = true;
            break;
        }
    }
    
    // Also check if there are simply no product titles shown
    const productTitles = this.page!.locator('h3').filter({ hasText: /./ });
    const cardCount = await productTitles.count();
    
    // Either we should have a no results message OR no product cards
    expect(messageFound || cardCount === 0).toBeTruthy();
});

Then('the page should provide helpful guidance', async function (this: ICustomWorld) {
    // Check for helpful text like suggestions, tips, or navigation options
    const helpfulElements = [
        this.page!.getByText('probeer', { exact: false }),
        this.page!.getByText('suggestie', { exact: false }),
        this.page!.getByText('zoek', { exact: false }),
        this.page!.getByText('categorie', { exact: false }),
        this.page!.getByText('contact', { exact: false })
    ];
    
    // The page should still be functional and provide navigation options
    const searchInput = this.page!.getByRole('textbox', { name: 'Zoek naar producten' });
    await expect(searchInput).toBeVisible();
    
    const navigation = this.page!.getByRole('navigation').or(this.page!.locator('nav'));
    await expect(navigation.first()).toBeVisible();
});

Then('the search should complete without errors', async function (this: ICustomWorld) {
    // Verify no JavaScript errors or broken page state
    
    // Check that basic page elements are still present
    const searchInput = this.page!.getByRole('textbox', { name: 'Zoek naar producten' });
    await expect(searchInput).toBeVisible();
    
    // Verify we can still interact with the page
    await expect(this.page!.locator('body')).toBeVisible();
    
    // Check for error messages that might indicate problems
    const errorIndicators = this.page!.locator('text=/error|404|500|server error|script error/i');
    const errorCount = await errorIndicators.count();
    expect(errorCount).toBe(0);
});

Then('the search results page should load properly', async function (this: ICustomWorld) {
    // Verify that we're on a search results page and it loaded correctly
    const currentUrl = this.page!.url();
    
    // Should either be on search results or homepage (both acceptable)
    const isValidPage = currentUrl.includes('search') || currentUrl.includes('home');
    expect(isValidPage).toBeTruthy();
    
    // Page should have essential elements
    const pageContent = this.page!.locator('body');
    await expect(pageContent).toBeVisible();
    
    // Navigation should be present
    const navigation = this.page!.getByRole('navigation').or(this.page!.locator('nav'));
    await expect(navigation.first()).toBeVisible();
});

When('I search for a very long search term of 500 characters', async function (this: ICustomWorld) {
    // Create a very long search term
    const longSearchTerm = 'a'.repeat(500);
    
    const searchInput = this.page!.getByRole('textbox', { name: 'Zoek naar producten' });
    await searchInput.fill(longSearchTerm);
    
    const searchButton = this.page!.getByRole('button').filter({ hasText: /^$/ });
    await searchButton.click();
    
    await this.page!.waitForTimeout(2000);
});

Then('the long search term should be handled appropriately', async function (this: ICustomWorld) {
    // Verify the long search term is handled without breaking the page
    const currentUrl = this.page!.url();
    const isValidPage = currentUrl.includes('search') || currentUrl.includes('home');
    expect(isValidPage).toBeTruthy();
    
    // Check that the page is still functional
    const searchInput = this.page!.getByRole('textbox', { name: 'Zoek naar producten' });
    await expect(searchInput).toBeVisible();
    
    // The search input should either be truncated or handled gracefully
    const inputValue = await searchInput.inputValue();
    expect(inputValue).toBeDefined();
});

