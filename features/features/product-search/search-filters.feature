

Feature: Advanced Search Filters
    As a customer visiting the Ubel website
    I want to filter search results using various options
    So that I can find products that match my specific requirements

    Background:
        Given I navigate to "https://acc.ubel.nl/home"
        And I accept cookies if present
        And I search for "kogelkraan"
        And I should see search results page

    Scenario: Filter search results to show only in-stock products
        When I check the "Alleen voorraad producten tonen" checkbox
        Then I should see filtered results showing only in-stock products
        And the product count should be updated accordingly

    Scenario: Sort search results by different criteria
        When I click on the sort dropdown
        And I select "Populair" as sort option
        Then the search results should be reordered
        And the first result should reflect the new sort order

    Scenario: Navigate through multiple pages of search results
        Given there are multiple pages of search results
        When I click on the next page button
        Then I should see page "2" of search results
        And the pagination should show current page as "2"
        When I click on the previous page button
        Then I should see page "1" of search results
        And the pagination should show current page as "1"

    Scenario: Combine filters and sorting
        When I check the "Alleen voorraad producten tonen" checkbox
        And I click on the sort dropdown
        And I select "Populair" as sort option
        Then I should see filtered and sorted results
        And the filters should work together correctly

    # Scenario: Filter persistence during navigation
    #     When I check the "Alleen voorraad producten tonen" checkbox
    #     And I click on a product to view details
    #     And I navigate back to search results
    #     Then the "Alleen voorraad producten tonen" checkbox should still be checked
    #     And the filtered results should be maintained