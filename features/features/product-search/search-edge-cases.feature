@dev

Feature: Search Edge Cases and Error Handling
    As a customer visiting the Ubel website
    I want the search functionality to handle edge cases gracefully
    So that I have a good user experience even with invalid or unusual searches

    Background:
        Given I navigate to "https://acc.ubel.nl/home"
        And I accept cookies if present

    Scenario: Search with empty search box
        When I attempt to search with an empty search box
        Then the search should be handled gracefully
        And I should either see all products or remain on the homepage

    Scenario: Search for non-existent product
        When I search for "xyz123nonexistent"
        Then I should see search results page
        And I should see a "no results found" message or similar
        And the page should provide helpful guidance

    Scenario Outline: Search with special characters
        When I search for "<special_search>"
        Then the search should complete without errors
        And the search results page should load properly
        
        Examples:
            | special_search |
            | @#$%^&*()      |
            | <script>       |
            | ';DROP TABLE;  |

    Scenario: Search with very long search term
        When I search for a very long search term of 500 characters
        Then the search should complete without errors
        And the search results page should load properly
        And the long search term should be handled appropriately

    Scenario: Search term with mixed languages and characters
        When I search for "кран-valve-クレーン"
        Then the search should complete without errors

    Scenario: Numeric-only search terms
        When I search for "12345"
        Then the search should complete without errors
      