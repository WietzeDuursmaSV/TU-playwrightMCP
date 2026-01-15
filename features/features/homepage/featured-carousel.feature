Feature: Featured Products Carousel
    As a visitor to the Ubel website
    I want to interact with the featured products carousel on the homepage
    So that I can browse through highlighted products and navigate to their details

    Background:
        Given I navigate to "https://acc.ubel.nl/home"
        And I accept cookies if present

    Scenario: Featured products carousel is visible and functional
        When I locate the "Uitgelicht!" featured products section
        Then I should see the featured products carousel
        And I should see product cards with images, names, and descriptions

    Scenario: Carousel navigation controls work correctly
        Given the featured products carousel is visible
        When I click the "Next" button in the carousel
        Then the carousel should advance to show different products
        When I click the "Previous" button in the carousel
        Then the carousel should move backward to show previous products

    Scenario: Navigate through carousel to find specific product
        Given the featured products carousel is visible
        When I keep clicking "Next" until "2205T Kogelkraan met filter" becomes visible
        Then I should see the product "2205T Kogelkraan met filter"
        And the carousel should not exceed 20 navigation attempts

    Scenario: Click on product card to view details
        Given the featured products carousel is visible
        And I have navigated to make products visible
        When I click on the first available product card
        Then I should be navigated to a product detail page
        And the URL should match the pattern "/assortiment/*/*"
        And I should see a product title on the detail page