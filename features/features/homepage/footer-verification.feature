Feature: Footer Information and Links
    As a visitor to the Ubel website
    I want to verify all footer information and links are present and functional
    So that I can access company information, services, and legal documents

    Background:
        Given I navigate to "https://acc.ubel.nl/home"
        And I accept cookies if present
        And I scroll to the page footer

    Scenario: Company contact information verification
        Then I should see the company name "Ubel" in the footer
        And I should see the company address "Morseltoven 14, 7621 HB Borne"
        And I should see the footer phone number "T: (074) 243 53 34" as a clickable link
        And I should see the footer email "E: ubel@ubel.nl" as a clickable link

    Scenario: Company information section verification
        Then I should see the "Ons bedrijf" section in the footer
        And the "Ons bedrijf" section should contain the following links:
            | Nieuws      |
            | Over ons    |
            | Medewerkers |
            | Contact     |

    Scenario: Specialisms section verification
        Then I should see the "Specialismen" section in the footer
        And I should see "De specialismen van Ubel" in the footer
        And I should see "Referentieprojecten" in the footer

    Scenario: Online service section verification
        Then I should see the "Online service" section in the footer
        And I should see "Offerte aanvragen" in the footer
        And I should see "Productgids aanvragen" in the footer
        And I should see "Inschrijven nieuwsbrief" in the footer
        And I should see "Registreren als klant" in the footer

    Scenario: Social media links verification
        Then I should see 3 social media links in the footer
        And the social media links should have the following URLs:
            | https://twitter.com/ubel_appendages     |
            | https://www.facebook.com/ubelappendages/ |
            | https://www.linkedin.com/company/ubel/   |

    Scenario: Copyright and legal links verification
        Then I should see the copyright notice "© 2026 Ubel. All rights reserved."
        And I should see "Cookiebeleid" link in the footer
        And I should see "Compliance" link in the footer with URL "https://accept.ocp.technischeunie.nl/categorie/compliance"
        And I should see "Privacy statement" link in the footer

    Scenario: Company benefits verification
        Then I should see the following company benefits in the footer:
            | Uitgebreid en compleet pakket |
            | Specifieke technische kennis  |
            | Persoonlijke benadering       |
            | Advies in de ontwerpfase      |