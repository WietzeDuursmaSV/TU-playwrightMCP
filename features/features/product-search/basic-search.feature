Feature: Basic Product Search
    As a customer visiting the Ubel website
    I want to search for products using keywords
    So that I can find the products I need quickly and efficiently

    Background:
        Given I navigate to "https://acc.ubel.nl/home"
        And I accept cookies if present

    Scenario: Basic product search with results
        When I search for "kogelkraan"
        Then I should see search results page
        And I should see the search results header with count "212"
        And I should see product cards with all required information

    Scenario Outline: Search for different product types
        When I search for "<search_term>"
        Then I should see search results page
        And I should see search results for "<search_term>"
        
        Examples:
            | search_term |
            | kogelkraan  |
            | slang       |
            | fitting     |