
Feature: Homepage Loading and Basic Elements
    As a visitor to the Ubel website
    I want to access the homepage and verify all essential elements are present
    So that I can navigate the site and access company information and products

    Background:
        Given I navigate to "https://acc.ubel.nl/home"
        And I accept cookies if present

    Scenario: Homepage loads with correct title and handles cookie consent
        Then the page title should be "Ubel | Home"
        When the cookie consent banner is displayed
        Then I should be able to accept cookies by clicking "Akkoord"

    Scenario: Main navigation menu verification
        Then I should see the main navigation menu with the following items:
            | Home         |
            | Assortiment  |
            | Ons bedrijf  |
            | Specialismen |
            | Nieuws       |
            | Brochures    |
            | Informatie   |

    Scenario: Header contact information verification
        Then I should see the phone number "0742 435 334" as a clickable link with href "tel:0742435334"
        And I should see the email "ubel@ubel.nl" as a clickable link with href "mailto:ubel@ubel.nl"

    Scenario: Search functionality verification
        Then I should see a search box with placeholder "Zoek naar producten"
        And the search box should be interactive

    Scenario: Shopping cart initial state verification
        Then I should see the shopping cart icon
        And the cart should display "0" items initially

    Scenario: Company logo functionality verification
        Then I should see the company logo with alt text "Ubel"
        When I click on the company logo
        Then I should remain on the same page

