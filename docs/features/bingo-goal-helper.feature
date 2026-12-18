@goal-bingo @bingo-helper
Feature: "Help me create a goal" on the Bingo page
  A drawer with the same goal questions and recommendations as Create Goal. Every goal it
  adds fills the next empty square.

  Background:
    Given I am signed in
    And I am on the "/bingo" page

  @US-36
  Scenario: Opening and closing the helper
    When I click "Help me create a goal"
    Then the helper drawer opens with the goal questions
    And the button reads "Close helper"
    When I click "Done"
    Then the helper drawer closes
    And the button reads "Help me create a goal"

  @US-36
  Scenario: The helper starts fresh every time
    Given I opened the helper and typed "run a 5k race"
    And I closed the helper
    When I click "Help me create a goal"
    Then "Generally, what would you like to accomplish?" is empty

  @US-36
  Scenario: Opening the helper closes an open square
    Given square 0 has the goal "Run a 5K race"
    And I have the "Run a 5K race" square selected
    When I click "Help me create a goal"
    Then the square drawer closes
    And the helper drawer opens

  @US-36 @US-32
  Scenario: Opening the helper with unsaved square edits asks to save first
    Given square 0 has the goal "Run a 5K race"
    And I am editing square 0 with unsaved text "Run a 10K race"
    When I click "Help me create a goal" and answer "OK" to "Save your changes to this square?"
    Then the card is saved with "Run a 10K race" in square 0
    And the helper drawer opens

  @US-36
  Scenario: Recommendations need a specific, measurable, dated goal
    When I click "Help me create a goal"
    Then the "Create recommendation" button is disabled
    When I complete the goal in the helper
    Then the "Create recommendation" button is enabled

  @US-36
  Scenario: Adding helper goals fills the next empty squares
    Given my card's first empty square is square 3
    When I click "Help me create a goal"
    And I complete the goal in the helper
    And I receive a recommendation
    And I click "Add to BINGO" for the polished goal
    Then square 3 shows the polished goal
    And I see "✓ 1 goal added to your card so far"
    When I click "Add to BINGO" for the first supporting goal
    Then square 4 shows that supporting goal
    And I see "✓ 2 goals added to your card so far"
    And the helper drawer is still open

  @US-36 @US-27
  Scenario: A full card asks which square to replace
    Given every non-FREE square on my Bingo card has a goal
    When I click "Help me create a goal"
    And I complete the goal in the helper
    And I receive a recommendation
    And I click "Add to BINGO" for the polished goal
    Then I see "Your board is full. Choose a square to replace, or cancel."
    When I choose a square to replace
    Then that square shows the polished goal

  @US-36 @US-26
  Scenario: Guests are asked to sign in when adding from the helper
    Given I am a guest
    And I am on the "/bingo" page
    When I click "Help me create a goal"
    And I complete the goal in the helper
    And I receive a recommendation
    And I click "Sign in & add to BINGO card" for the polished goal
    Then the Cognito sign-in popup opens
