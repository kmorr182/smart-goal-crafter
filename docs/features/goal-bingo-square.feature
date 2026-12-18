@goal-bingo
Feature: Edit and finish a Bingo square
  Clicking a square opens a drawer at the bottom of the screen for that square.

  Background:
    Given I am signed in
    And I am on the "/bingo" page

  # --- Adding a goal directly ---------------------------------------------

  @US-30
  Scenario: An empty square opens straight into editing
    When I click an "Add a goal" square
    Then the square drawer opens with an empty "Type a goal…" box that has focus
    And the "Save" button is disabled
    And I do not see "Mark as finished"

  @US-30
  Scenario: Typing a goal and saving it
    When I click an "Add a goal" square
    And I type "Run a 5K race" into the goal box
    Then the "Health & Fitness" category chip is selected
    When I click "Save"
    Then the card is saved with "Run a 5K race" in that square
    And the drawer shows "Run a 5K race" as read-only text with a "Health & Fitness" badge
    And I see "Edit" and "Mark as finished" buttons

  @US-30
  Scenario: The goal box is limited to 500 characters
    When I click an "Add a goal" square
    And I type 600 characters into the goal box
    Then the goal box contains 500 characters

  @US-30
  Scenario: Leading and trailing spaces are trimmed when saving
    When I click an "Add a goal" square
    And I type "  Run a 5K race  " into the goal box
    And I click "Save"
    Then the card is saved with "Run a 5K race" in that square

  @US-31
  Scenario: Cancelling a brand-new square closes the drawer
    When I click an "Add a goal" square
    And I type "Something" into the goal box
    And I click "Close"
    Then the square drawer closes
    And the square still shows "Add a goal"
    And no card is saved

  # --- Editing an existing goal -------------------------------------------

  @US-31
  Scenario: Editing an existing goal
    Given square 0 has the goal "Run a 5K race"
    When I click the "Run a 5K race" square
    And I click "Edit"
    And I replace the goal box text with "Save $1000 for a trip"
    Then the "Finance" category chip is selected
    When I click "Save"
    Then the card is saved with "Save $1000 for a trip" in square 0

  @US-31
  Scenario: Picking a category overrides auto-detection
    Given square 0 has the goal "Run a 5K race"
    When I click the "Run a 5K race" square
    And I click "Edit"
    And I click the "Personal" category chip
    And I type " every week" into the goal box
    Then the "Personal" category chip is still selected
    When I click "Save"
    Then square 0 is saved with category override "personal"

  @US-31
  Scenario: Editing resets a previous manual category
    Given square 0 has the goal "Run a 5K race" with category override "personal"
    When I click the "Run a 5K race" square
    And I click "Edit"
    And I replace the goal box text with "Learn Spanish"
    Then the "Learning" category chip is selected

  @US-31
  Scenario: Cancelling an edit restores the saved goal
    Given square 0 has the goal "Run a 5K race"
    When I click the "Run a 5K race" square
    And I click "Edit"
    And I replace the goal box text with "Something else"
    And I click "Close"
    Then the drawer shows "Run a 5K race" as read-only text
    And no card is saved

  @US-31
  Scenario: Save is disabled when nothing changed
    Given square 0 has the goal "Run a 5K race"
    When I click the "Run a 5K race" square
    And I click "Edit"
    Then the "Save" button is disabled

  @US-31
  Scenario: Clicking the selected square again closes the drawer
    Given square 0 has the goal "Run a 5K race"
    When I click the "Run a 5K race" square
    And I click the "Run a 5K race" square
    Then the square drawer closes

  @US-31
  Scenario: The page behind the drawer does not scroll
    When I click an "Add a goal" square
    Then the page body does not scroll
    When I click "Close"
    Then the page body scrolls again

  # --- Unsaved changes -----------------------------------------------------

  @US-32
  Scenario: Switching squares with unsaved changes and choosing to save
    Given square 0 has the goal "Run a 5K race"
    When I click the "Run a 5K race" square
    And I click "Edit"
    And I replace the goal box text with "Run a 10K race"
    And I click another square and answer "OK" to "Save your changes to this square?"
    Then the card is saved with "Run a 10K race" in square 0
    And the other square's drawer opens

  @US-32
  Scenario: Switching squares with unsaved changes and choosing not to save
    Given square 0 has the goal "Run a 5K race"
    When I click the "Run a 5K race" square
    And I click "Edit"
    And I replace the goal box text with "Run a 10K race"
    And I click another square and answer "Cancel" to "Save your changes to this square?"
    Then no card is saved
    And the other square's drawer opens
    And square 0 still shows "Run a 5K race"

  @US-32
  Scenario: A failed save keeps me on the current square
    Given square 0 has the goal "Run a 5K race"
    And saving the card fails with "Could not save the card right now"
    When I click the "Run a 5K race" square
    And I click "Edit"
    And I replace the goal box text with "Run a 10K race"
    And I click another square and answer "OK" to "Save your changes to this square?"
    Then I see "Could not save the card right now"
    And the drawer for square 0 is still open

  # --- Finishing a goal ----------------------------------------------------

  @US-33
  Scenario: Marking a goal as finished
    Given square 0 has the goal "Run a 5K race"
    When I click the "Run a 5K race" square
    And I click "Mark as finished"
    Then the card is saved with square 0 completed
    And the square is labelled "Run a 5K race, completed"
    And the button reads "Mark as not finished"
    And the "Edit" button is disabled

  @US-33
  Scenario: Un-finishing a goal
    Given square 0 has the finished goal "Run a 5K race"
    When I click the "Run a 5K race" square
    And I click "Mark as not finished"
    Then the card is saved with square 0 not completed
    And the square is labelled "Run a 5K race, not completed yet"

  @US-33
  Scenario: A save error is shown above the card
    Given square 0 has the goal "Run a 5K race"
    And saving the card fails with "Could not save the card right now"
    When I click the "Run a 5K race" square
    And I click "Mark as finished"
    Then I see "Could not save the card right now"

  # --- Guests ----------------------------------------------------------------

  @US-29
  Scenario: Guests are asked to sign in to save a square
    Given I am a guest
    And I am on the "/bingo" page
    When I click an "Add a goal" square
    And I type "Run a 5K race" into the goal box
    Then I see "Sign in to save" instead of "Save"
    When I click "Sign in to save"
    Then the Cognito sign-in popup opens
