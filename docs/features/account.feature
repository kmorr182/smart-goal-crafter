@account
Feature: Account menu
  The gear icon in the nav bar is the entry point for signing in and out.

  @US-08
  Scenario: A guest sees only the sign-in option
    Given I am a guest
    When I open the "Settings" menu
    Then I see an "Account" section with a "Sign in" button
    And I do not see "View Achievements"
    And I do not see "Options"

  @US-08
  Scenario: A guest starts signing in from the menu
    Given I am a guest
    When I open the "Settings" menu
    And I click "Sign in"
    Then the Cognito sign-in popup opens

  @US-09
  Scenario: A member sees their email and personal links
    Given I am signed in as "pat@example.com"
    When I open the "Settings" menu
    Then I see "pat@example.com"
    And I see a "View Achievements" button
    And I see an "Options" button
    And I see a "Sign out" button

  @US-09
  Scenario Outline: Menu shortcuts go to the member's pages
    Given I am signed in
    When I open the "Settings" menu
    And I click "<button>"
    Then I am on the "<path>" page

    Examples:
      | button            | path          |
      | View Achievements | /achievements |
      | Options           | /settings     |

  // TODO: Implement this
  # Not implemented yet: the app currently always returns to /bingo after signing out.
  @US-10
  Scenario Outline: A member signs out and returns to the page they were on
    Given I am signed in
    And I am on the "<page>" page
    When I open the "Settings" menu
    And I click "Sign out"
    Then my local sign-in session is removed
    And I am sent to the Cognito logout page with a return address of "<page>"
    And after signing out I am back on the "<page>" page as a guest

    Examples:
      | page          |
      | /             |
      | /bingo        |
      | /achievements |
      | /settings     |
      | /faq          |
