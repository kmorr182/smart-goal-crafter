@achievements
Feature: Achievements page
  Lists every badge the member has earned (GET /api/badges), grouped by year.

  @US-40
  Scenario: No badges yet
    Given I am signed in
    And I have earned no badges
    When I visit "/achievements"
    Then I see "No badges yet — complete a line on your Goal Bingo card to earn your first one."

  @US-40
  Scenario: Badges are grouped by year, newest year first
    Given I am signed in
    And I have earned these badges:
      | badge            | year |
      | First Goal Bingo | 2025 |
      | Horizontal Bingo | 2025 |
      | Four Corners     | 2026 |
    When I visit "/achievements"
    Then I see the year headings "2026" then "2025"
    And under "2026" I see "Four Corners"
    And under "2025" I see "First Goal Bingo" and "Horizontal Bingo"
    And each badge shows its description and share options

  @US-40
  Scenario: Loading and error states
    Given I am signed in
    And loading badges fails with "Could not load badges right now"
    When I visit "/achievements"
    Then I briefly see "Loading your achievements…"
    And then I see "Could not load badges right now Please refresh the page to try again."

  @US-41
  Scenario: Guests are asked to sign in
    Given I am a guest
    When I visit "/achievements"
    Then I see "Sign in to see the badges you've earned."
    When I click "Sign in"
    Then the Cognito sign-in popup opens

