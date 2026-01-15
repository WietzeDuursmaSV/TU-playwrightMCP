import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ICustomWorld } from '../support/world';

Given('I can see the {string} section', async function (this: ICustomWorld, sectionText: string) {
    await expect(this.page!.getByText(sectionText)).toBeVisible();
});

When('I click on the category dropdown {string}', async function (this: ICustomWorld, dropdownName: string) {
    await this.page!.getByRole('combobox', { name: dropdownName }).click();
});

When('I select the category {string}', async function (this: ICustomWorld, categoryName: string) {
    await this.page!.getByRole('option', { name: categoryName, exact: true }).click();
});

When('I click on the application dropdown {string}', async function (this: ICustomWorld, dropdownName: string) {
    await this.page!.getByRole('combobox', { name: dropdownName }).click();
});

When('I select the application {string}', async function (this: ICustomWorld, applicationName: string) {
    await this.page!.getByRole('option', { name: applicationName }).click();
});

When('I click the {string} button', async function (this: ICustomWorld, buttonName: string) {
    await this.page!.getByRole('button', { name: buttonName }).click();
});

Then('I should be navigated to the filtered product results page', async function (this: ICustomWorld) {
    await expect(this.page!).toHaveURL(/.*categories\/afsluiters.*filterId=.*/);
});

Then('I should see the category heading {string}', async function (this: ICustomWorld, headingText: string) {
    await expect(this.page!.getByRole('heading', { name: headingText, level: 1 })).toBeVisible();
});

Then('I should see the application filter tab', async function (this: ICustomWorld) {
    await expect(this.page!.getByRole('tab', { name: /Applicatie/ })).toBeVisible();
});

Then('I should see the stock filter checkbox {string}', async function (this: ICustomWorld, checkboxText: string) {
    await expect(this.page!.getByRole('checkbox', { name: checkboxText })).toBeVisible();
});