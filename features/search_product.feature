@search_product
Feature: eBay Product Search

  Background:
    Given the user is on ebay page
    When the user focuses on the site search box
    Then the site search box is visible

  Scenario Outline: Keyword search returns relevant results
    When the user types "<keyword>" in the site search box
    When the user submits the site search
    Then the results page shows listings related to "<keyword>"

    Examples:
      | keyword          |
      | iphone 14        |
      | air jordan 1     |
      | lego technic     |
      | sony wh-1000xm5  |

  Scenario: Category-limited search via dropdown
    When the user opens the category dropdown
    When the user selects "Cell Phones & Accessories"
    When the user types "iphone 14" in the site search box
    When the user submits the site search
    Then the results page header shows "Cell Phones & Accessories"
    Then each result shows a breadcrumb that includes "Cell Phones & Accessories"

  Scenario: Search using suggestion from autosuggest list
    When the user types "nik" in the site search box
    When the user selects the suggestion "nike shoes"
    Then the results page shows listings related to "nike shoes"

  Scenario: Price filter limits results within min and max range
    When the user types "mechanical keyboard" in the site search box
    When the user submits the site search
    When the user sets minimum price to "50"
    When the user sets maximum price to "120"
    Then each visible result shows a price within "50" to "120"

  Scenario: Sort by Price + Shipping lowest first
    When the user types "usb c hub" in the site search box
    When the user submits the site search
    When the user opens the sort dropdown
    When the user chooses "Price + Shipping: lowest first"
    Then the first result has a total cost less than or equal to the second result

  Scenario: Filter by item condition New
    When the user types "playstation 5 controller" in the site search box
    When the user submits the site search
    When the user applies filter "Condition: New"
    Then each visible result shows condition New

  Scenario: Filter by Buy It Now purchase option
    When the user types "laptop" in the site search box
    When the user submits the site search
    When the user applies filter "Buy It Now"
    Then each visible result shows a Buy It Now action

  Scenario: Pagination moves to page 2 with different set of results
    When the user types "wireless mouse" in the site search box
    When the user submits the site search
    When the user goes to results page "2"
    Then the results page indicator shows page "2"
    Then at least one listing on page "2" differs from page "1"

  Scenario: Misspelled query shows zero results with a correction suggestion
    When the user types "iphnoe 55 ultra zzz" in the site search box
    When the user submits the site search
    Then the results page shows a zero results message
    Then a suggestion block offers a corrected query

  Scenario: Save this search prompts sign in when not authenticated
    When the user types "gaming chair" in the site search box
    When the user submits the site search
    When the user chooses Save this search
    Then a sign in prompt appears