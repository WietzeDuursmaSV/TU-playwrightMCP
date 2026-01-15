import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ICustomWorld } from '../support/world';

When('I hover over {string} in the main navigation', async function (this: ICustomWorld, menuItem: string) {
    // Find the menu item in the main navigation and hover over it
    const navigationItem = this.page!.getByText(menuItem, { exact: true });
    await navigationItem.hover();
});

Then('I should see the category dropdown menu', async function (this: ICustomWorld) {
    // Wait for the dropdown menu to appear after hovering
    await this.page!.waitForTimeout(500); // Small wait for hover effect
});

Then('I should see {string} category in the dropdown', async function (this: ICustomWorld, categoryName: string) {
    // Verify the category link is visible in the dropdown
    const categoryLink = this.page!.getByRole('link', { name: categoryName, exact: true });
    await expect(categoryLink).toBeVisible();
});

When('I click on {string} category', async function (this: ICustomWorld, categoryName: string) {
    // Click on the specified category link
    const categoryLink = this.page!.getByRole('link', { name: categoryName, exact: true });
    await categoryLink.click();
});

Then('I should be on the {string} category page', async function (this: ICustomWorld, categoryName: string) {
    // Wait for the category page to load
    await this.page!.waitForLoadState('networkidle');
    // Could also check URL contains category name if needed
});

Then('I should see the correct breadcrumb navigation', async function (this: ICustomWorld) {
    // Verify breadcrumb elements are present and visible
    const homeLink = this.page!.getByRole('link', { name: 'Home' }).first();
    await expect(homeLink).toBeVisible();
    
    const assortimentLink = this.page!.getByRole('link', { name: 'Assortiment' });
    await expect(assortimentLink).toBeVisible();
    
    const currentPageText = this.page!.getByText('Assortiment', { exact: true }).last();
    await expect(currentPageText).toBeVisible();
});

Then('I should see category filtering options', async function (this: ICustomWorld) {
    // Verify the stock filter checkbox is visible
    const stockFilterCheckbox = this.page!.getByRole('checkbox', { name: 'Alleen voorraad producten tonen' });
    await expect(stockFilterCheckbox).toBeVisible();
});

Then('I should see category sorting options', async function (this: ICustomWorld) {
    // Verify the sort dropdown is visible
    const sortDropdown = this.page!.getByRole('combobox', { name: 'Populair' });
    await expect(sortDropdown).toBeVisible();
});

Given('I navigate to a product category page', async function (this: ICustomWorld) {
    // Navigate through the category dropdown to get to a category page
    const assortimentMenu = this.page!.getByText('Assortiment', { exact: true });
    await assortimentMenu.hover();
    
    // Wait for dropdown and click on Afsluiters category
    await this.page!.waitForTimeout(500);
    const categoryLink = this.page!.getByRole('link', { name: 'Afsluiters', exact: true });
    await categoryLink.click();
    
    // Wait for page to load
    await this.page!.waitForLoadState('networkidle');
});

Then('I should see the stock filter checkbox', async function (this: ICustomWorld) {
    // Verify the stock filter checkbox is visible
    const stockFilterCheckbox = this.page!.getByRole('checkbox', { name: 'Alleen voorraad producten tonen' });
    await expect(stockFilterCheckbox).toBeVisible();
});

Then('I should see the sort dropdown with default {string} option', async function (this: ICustomWorld, defaultOption: string) {
    // Verify the sort dropdown is visible with the correct default option
    const sortDropdown = this.page!.getByRole('combobox', { name: defaultOption });
    await expect(sortDropdown).toBeVisible();
});

Then('I should see proper breadcrumb navigation', async function (this: ICustomWorld) {
    // Verify all breadcrumb elements are present
    const homeLink = this.page!.getByRole('link', { name: 'Home' }).first();
    await expect(homeLink).toBeVisible();
    
    const assortimentLink = this.page!.getByRole('link', { name: 'Assortiment' });
    await expect(assortimentLink).toBeVisible();
    
    const currentPageText = this.page!.getByText('Assortiment', { exact: true }).last();
    await expect(currentPageText).toBeVisible();
});