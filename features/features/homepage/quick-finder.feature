Feature: Quick Product Finder
    As a visitor to the Ubel website
    I want to use the quick product finder to locate specific products
    So that I can quickly find products matching my category and application needs

    Background:
        Given I navigate to "https://acc.ubel.nl/home"
        And I accept cookies if present

    Scenario: Successfully use quick product finder with category and application selection
        Given I can see the "Snel een artikel vinden" section
        When I click on the category dropdown "Selecteer een categorie"
        And I select the category "Afsluiters"
        And I click on the application dropdown "Selecteer een applicatie"
        And I select the application "CV en Koeling (GKW)"
        And I click the "PRODUCTEN TONEN" button
        Then I should be navigated to the filtered product results page
        And the page title should be "Ubel | Assortiment"
        And I should see the category heading "Afsluiters"
        And I should see the application filter tab
        And I should see the stock filter checkbox "Alleen voorraad producten tonen"