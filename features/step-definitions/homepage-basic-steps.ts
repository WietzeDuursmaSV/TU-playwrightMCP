import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ICustomWorld } from '../support/world';

When('the cookie consent banner is displayed', async function (this: ICustomWorld) {
    const cookieButton = this.page!.getByRole('button', { name: 'Akkoord' });
    if (await cookieButton.isVisible()) {
        // Store that banner is visible for next step
        this.cookieBannerVisible = true;
    }
});

Then('I should be able to accept cookies by clicking {string}', async function (this: ICustomWorld, buttonText: string) {
    if (this.cookieBannerVisible) {
        const cookieButton = this.page!.getByRole('button', { name: buttonText });
        await cookieButton.click();
    }
});

Then('I should see the main navigation menu with the following items:', async function (this: ICustomWorld, dataTable) {
    const navigation = this.page!.getByRole('navigation').first();
    
    for (const row of dataTable.raw()) {
        const menuItem = row[0];
        await expect(navigation.getByText(menuItem)).toBeVisible();
    }
});

Then('I should see the phone number {string} as a clickable link with href {string}', async function (this: ICustomWorld, phoneNumber: string, expectedHref: string) {
    const headerBanner = this.page!.getByRole('banner');
    const phoneLink = headerBanner.getByRole('link', { name: phoneNumber });
    await expect(phoneLink).toBeVisible();
    await expect(phoneLink).toHaveAttribute('href', expectedHref);
});

Then('I should see the email {string} as a clickable link with href {string}', async function (this: ICustomWorld, email: string, expectedHref: string) {
    const headerBanner = this.page!.getByRole('banner');
    const emailLink = headerBanner.getByRole('link', { name: email });
    await expect(emailLink).toBeVisible();
    await expect(emailLink).toHaveAttribute('href', expectedHref);
});

Then('I should see a search box with placeholder {string}', async function (this: ICustomWorld, placeholderText: string) {
    const searchBox = this.page!.getByRole('textbox', { name: placeholderText });
    await expect(searchBox).toBeVisible();
    await expect(searchBox).toHaveAttribute('placeholder', placeholderText);
});

Then('the search box should be interactive', async function (this: ICustomWorld) {
    const searchBox = this.page!.getByRole('textbox', { name: 'Zoek naar producten' });
    await expect(searchBox).toBeEnabled();
});

Then('I should see the shopping cart icon', async function (this: ICustomWorld) {
    const cartIcon = this.page!.locator('[class*="cart"]').first();
    await expect(cartIcon).toBeVisible();
});

Then('the cart should display {string} items initially', async function (this: ICustomWorld, itemCount: string) {
    const cartIcon = this.page!.locator('[class*="cart"]').getByText(itemCount).first();
    await expect(cartIcon).toBeVisible();
});

Then('I should see the company logo with alt text {string}', async function (this: ICustomWorld, altText: string) {
    const logo = this.page!.getByRole('img', { name: altText });
    await expect(logo).toBeVisible();
});

When('I click on the company logo', async function (this: ICustomWorld) {
    const logo = this.page!.getByRole('img', { name: 'Ubel' });
    this.currentUrl = this.page!.url();
    await logo.click();
});

Then('I should remain on the same page', async function (this: ICustomWorld) {
    await expect(this.page!).toHaveURL(this.currentUrl!);
});