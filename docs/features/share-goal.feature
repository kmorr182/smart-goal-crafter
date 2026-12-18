@share-goal
Feature: Share a goal
  The preview panel's "Share this goal" row lets anyone share the goal without an account.

  Background:
    Given I am on the "/" page
    And I have begun a goal with the idea "run a 5k race"

  @US-23
  Scenario: Share buttons are disabled until the goal is specific, measurable and dated
    Given my goal is not complete
    Then the "Share in email", "Share on X", and "Copy text" buttons are disabled

  @US-23
  Scenario: Copy the goal text
    Given my goal is complete
    When I click "Copy text"
    Then the clipboard contains:
      """
      I'm challenging myself:

      In order to run a 5k race, I will finish in under 30 minutes, by Mar 1, 2027.

      — made with SMART Goal Crafter · https://smartgoalcrafter.com
      """
    And the button briefly reads "Copied!"
    And after about 2 seconds it reads "Copy text" again

  @US-23
  Scenario: Share by email
    Given my goal is complete
    When I click "Share in email"
    Then a mailto link opens with subject "My SMART goal"
    And the email body contains my goal sentence and the attribution line

  @US-23
  Scenario: Share on X
    Given my goal is complete
    When I click "Share on X"
    Then a new tab opens to "https://twitter.com/intent/tweet"
    And the tweet text contains "I'm challenging myself:", my goal sentence, and "https://smartgoalcrafter.com"
    And the tweet text does not contain "made with SMART Goal Crafter"

  @US-24
  Scenario: The polished recommendation is shared when available
    Given my goal is complete
    And I have received a recommendation "Run a 5K race without stopping by March 1, 2027."
    When I click "Copy text"
    Then the clipboard contains "Run a 5K race without stopping by March 1, 2027."
    And the clipboard does not contain "In order to"

  @US-23
  Scenario: Clipboard permission denied fails quietly
    Given my goal is complete
    And clipboard access is denied
    When I click "Copy text"
    Then the button still reads "Copy text"
    And no error is shown
