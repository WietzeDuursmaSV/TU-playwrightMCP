Feature: Product Category Navigation
    As a customer visiting the Ubel website
    I want to navigate through product categories
    So that I can browse products by their category and find what I'm looking for

    Background:
        Given I navigate to "https://acc.ubel.nl/home"
        And I accept cookies if present

    Scenario: Navigate to product category through dropdown menu
        When I hover over "Assortiment" in the main navigation
        Then I should see the category dropdown menu
        And I should see "Afsluiters" category in the dropdown
        When I click on "Afsluiters" category
        Then I should be on the "Afsluiters" category page
        And I should see the correct breadcrumb navigation
        And I should see category filtering options
        And I should see category sorting options

    Scenario: Category page elements verification
        Given I navigate to a product category page
        Then I should see the stock filter checkbox
        And I should see the sort dropdown with default "Populair" option
        And I should see proper breadcrumb navigation