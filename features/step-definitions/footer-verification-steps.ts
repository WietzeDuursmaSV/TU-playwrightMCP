import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ICustomWorld } from '../support/world';

Given('I scroll to the page footer', async function (this: ICustomWorld) {
    await this.page!.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
});

Then('I should see the company name {string} in the footer', async function (this: ICustomWorld, companyName: string) {
    await expect(this.page!.locator('footer').getByText(companyName, { exact: true })).toBeVisible();
});

Then('I should see the company address {string}', async function (this: ICustomWorld, address: string) {
    await expect(this.page!.getByText(address)).toBeVisible();
});

Then('I should see the footer phone number {string} as a clickable link', async function (this: ICustomWorld, phoneText: string) {
    await expect(this.page!.getByRole('link', { name: phoneText })).toBeVisible();
});

Then('I should see the footer email {string} as a clickable link', async function (this: ICustomWorld, emailText: string) {
    await expect(this.page!.getByRole('link', { name: emailText })).toBeVisible();
});

Then('I should see the {string} section in the footer', async function (this: ICustomWorld, sectionName: string) {
    await expect(this.page!.locator('footer').getByText(sectionName, { exact: true })).toBeVisible();
});

Then('the {string} section should contain the following links:', async function (this: ICustomWorld, sectionName: string, dataTable) {
    const section = this.page!.locator('footer').getByText(sectionName).locator('..');
    
    for (const row of dataTable.raw()) {
        const linkText = row[0];
        await expect(section.getByText(linkText, { exact: true })).toBeVisible();
    }
});

Then('I should see {string} in the footer', async function (this: ICustomWorld, text: string) {
    await expect(this.page!.locator('footer').getByText(text)).toBeVisible();
});

Then('I should see {string} link in the footer', async function (this: ICustomWorld, linkText: string) {
    await expect(this.page!.locator('footer').getByRole('link', { name: linkText })).toBeVisible();
});

Then('I should see {int} social media links in the footer', async function (this: ICustomWorld, expectedCount: number) {
    const socialMediaLinks = this.page!.locator('footer').getByRole('link', { name: 'Twitter' });
    await expect(socialMediaLinks).toHaveCount(expectedCount);
    
    // Verify all links are visible
    for (let i = 0; i < expectedCount; i++) {
        await expect(socialMediaLinks.nth(i)).toBeVisible();
    }
});

Then('the social media links should have the following URLs:', async function (this: ICustomWorld, dataTable) {
    const socialMediaLinks = this.page!.locator('footer').getByRole('link', { name: 'Twitter' });
    const urls = dataTable.raw();
    
    for (let i = 0; i < urls.length; i++) {
        const expectedUrl = urls[i][0];
        await expect(socialMediaLinks.nth(i)).toHaveAttribute('href', expectedUrl);
    }
});

Then('I should see the copyright notice {string}', async function (this: ICustomWorld, copyrightText: string) {
    await expect(this.page!.locator('footer').getByText(copyrightText)).toBeVisible();
});

Then('I should see {string} link in the footer with URL {string}', async function (this: ICustomWorld, linkText: string, expectedUrl: string) {
    const link = this.page!.locator('footer').getByRole('link', { name: linkText });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', expectedUrl);
});

Then('I should see the following company benefits in the footer:', async function (this: ICustomWorld, dataTable) {
    for (const row of dataTable.raw()) {
        const benefitText = row[0];
        await expect(this.page!.locator('footer').getByText(benefitText)).toBeVisible();
    }
});