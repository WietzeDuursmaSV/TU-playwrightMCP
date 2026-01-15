# Cucumber BDD with Playwright

This project now supports Behavior-Driven Development (BDD) testing using Cucumber with Playwright.

## Setup

### Installation
The required dependencies have been added to package.json. Run:
```bash
npm install
```

## Project Structure

```
├── features/                 # Gherkin feature files (.feature)
│   └── example.feature      # Example feature file
├── step-definitions/        # Step definition files (.ts)
│   └── common.steps.ts     # Common step definitions
├── support/                 # Support files
│   ├── hooks.ts            # Before/After hooks
│   └── world.ts            # World object and helper methods
├── reports/                 # Test reports and screenshots
│   └── screenshots/        # Failed test screenshots
├── cucumber.config.js      # Cucumber configuration
└── tsconfig.cucumber.json  # TypeScript config for Cucumber
```

## Running Tests

### Cucumber BDD Tests
```bash
# Run all BDD tests
npm run test:bdd

# Run BDD tests in parallel
npm run test:bdd:parallel

# Run BDD tests with HTML report
npm run test:bdd:report
```

### Traditional Playwright Tests
```bash
# Run regular Playwright tests
npm run test

# Run with UI mode
npm run test:ui

# Show test report
npm run test:report
```

## Writing Features

Features are written in Gherkin syntax in `.feature` files in the `features/` directory.

Example:
```gherkin
Feature: Login functionality
  As a user
  I want to log in to the application
  So that I can access my account

  Scenario: Successful login
    Given I navigate to the login page
    When I enter valid credentials
    And I click the login button
    Then I should be redirected to the dashboard
```

## Writing Step Definitions

Step definitions are written in TypeScript in the `step-definitions/` directory.

Example:
```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Given('I navigate to the login page', async function () {
  await this.page.goto('/login');
});

When('I enter valid credentials', async function () {
  await this.page.fill('#username', 'testuser');
  await this.page.fill('#password', 'password123');
});
```

## Configuration

### Browser Selection
Set the `BROWSER` environment variable to choose the browser:
```bash
BROWSER=firefox npm run test:bdd
BROWSER=webkit npm run test:bdd
BROWSER=chromium npm run test:bdd  # default
```

### Headless Mode
Set `HEADLESS=false` to run in headed mode:
```bash
HEADLESS=false npm run test:bdd
```

## Reports

- HTML reports are generated in `reports/cucumber_report.html`
- JSON reports are generated in `reports/cucumber_report.json`
- Screenshots of failed tests are saved in `reports/screenshots/`

## Helper Methods

The `World` class in `support/world.ts` provides helper methods:

- `navigateToUrl(url)` - Navigate to a URL
- `waitForElement(selector)` - Wait for element to appear
- `clickElement(selector)` - Click an element
- `fillInput(selector, text)` - Fill an input field
- `getText(selector)` - Get text content of element
- `takeScreenshot(name?)` - Take a screenshot

## Best Practices

1. Keep scenarios focused and independent
2. Use descriptive step names
3. Reuse step definitions where possible
4. Use Background for common setup steps
5. Use Scenario Outline for data-driven tests
6. Keep page-specific logic in separate step definition files