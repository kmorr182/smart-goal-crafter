@navigation
Feature: Navigation and site shell
  The nav bar, footer, and routing are shared by every page.

  @US-01
  Scenario Outline: Primary navigation links go to the right page
    Given I am on the "<start>" page
    When I click the "<link>" link in the navigation bar
    Then I am on the "<path>" page

    Examples:
      | start         | link         | path          |
      | /bingo        | Create Goal  | /             |
      | /             | Goal Bingo   | /bingo        |
      | /             | Achievements | /achievements |

  @US-01
  Scenario: The brand name returns to the home page
    Given I am on the "/faq" page
    When I click "SMART Goal Crafter" in the navigation bar
    Then I am on the "/" page

  @US-02
  Scenario Outline: The About dropdown links to the informational pages
    Given I am on the "/" page
    When I open the "About" dropdown
    And I click "<link>"
    Then I am on the "<path>" page

    Examples:
      | link     | path      |
      | About Us | /about    |
      | Research | /research |
      | FAQ      | /faq      |

  @US-03
  Scenario: The mobile menu shows every navigation link
    Given I am using a phone-sized screen
    And I am on the "/" page
    When I click the "Menu" button
    Then I see the links "Create Goal", "Goal Bingo", "Achievements", "About Us", "Research", and "FAQ"
    When I click "Goal Bingo"
    Then I am on the "/bingo" page

  @US-07
  Scenario Outline: The current page's tab looks different from the others
    When I visit "<path>"
    Then the "<tab>" tab in the navigation bar is styled as the current page
    And no other navigation tab is styled as the current page

    Examples:
      | path          | tab          |
      | /             | Create Goal  |
      | /bingo        | Goal Bingo   |
      | /achievements | Achievements |

  @US-07
  Scenario: The current-page style moves when I navigate
    Given I am on the "/" page
    When I click the "Goal Bingo" link in the navigation bar
    Then the "Goal Bingo" tab is styled as the current page
    And the "Create Goal" tab is no longer styled as the current page

  @US-07
  Scenario Outline: About pages are marked as current inside the About dropdown
    When I visit "<path>"
    And I open the "About" dropdown
    Then the "<link>" link in the dropdown is styled as the current page
    And none of the main navigation tabs are styled as the current page

    Examples:
      | path      | link     |
      | /about    | About Us |
      | /research | Research |
      | /faq      | FAQ      |

  @US-07 @US-03
  Scenario: The mobile menu also marks the current page
    Given I am using a phone-sized screen
    And I am on the "/achievements" page
    When I click the "Menu" button
    Then the "Achievements" link in the menu is styled as the current page

  @US-07
  Scenario: Pages outside the navigation mark no tab as current
    When I visit "/settings"
    Then no navigation tab is styled as the current page

  @US-04
  Scenario: Unknown pages redirect to the home page
    When I visit "/this-page-does-not-exist"
    Then I am on the "/" page
    And I see "What are we wanting to accomplish at this point in our life?"

  @US-05
  Scenario Outline: Every page has a descriptive title
    When I visit "<path>"
    Then the browser title is "<title>"

    Examples:
      | path          | title                                    |
      | /             | SMART Goal Crafter                       |
      | /bingo        | Goal Bingo • SMART Goal Crafter          |
      | /achievements | Achievements • SMART Goal Crafter        |
      | /settings     | Settings • SMART Goal Crafter            |

  @US-06
  Scenario: The footer shows the current year and support links
    Given I am on the "/" page
    Then the footer shows "© <current year> SMART Goal Crafter"
    And the footer has a "Buy me a coffee ☕" link that opens in a new tab
    And the footer has a "Sitemap" link to "/sitemap.xml"
