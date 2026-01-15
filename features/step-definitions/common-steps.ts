import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { PlaywrightWorld, ICustomWorld } from "../support/world";

Given(
  "I navigate to {string}",
  async function (this: PlaywrightWorld, url: string) {
    await this.page.goto(url);
  }
);

Then('I accept cookies if present', async function (this: ICustomWorld) {
    const cookieButton = this.page!.getByRole('button', { name: 'Akkoord' });
    if (await cookieButton.isVisible()) {
        await cookieButton.click();
    }
});

When(
  "I click on {string}",
  async function (this: PlaywrightWorld, selector: string) {
    // Try to find by text first, if that fails, treat as CSS selector
    try {
      await this.page.click(`text=${selector}`);
    } catch {
      await this.page.click(selector);
    }
  }
);

When(
  "I fill {string} with {string}",
  async function (this: PlaywrightWorld, selector: string, text: string) {
    await this.page.fill(selector, text);
  }
);

Then(
  "I should see {string}",
  async function (this: PlaywrightWorld, text: string) {
    await expect(this.page.locator("text=" + text)).toBeVisible();
  }
);

Then(
  "the page title should be {string}",
  async function (this: PlaywrightWorld, title: string) {
    await expect(this.page).toHaveTitle(title);
  }
);

Then(
  "the URL should contain {string}",
  async function (this: PlaywrightWorld, urlFragment: string) {
    expect(this.page.url()).toContain(urlFragment);
  }
);

// Export to ensure the module is loaded
export {};
