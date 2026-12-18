@add-to-bingo
Feature: Add a goal to the Bingo card from Create Goal
  After a recommendation, each goal (polished or supporting) has its own "Add to BINGO" button.
  Goals land in the first empty, non-FREE square.

  Background:
    Given I am on the "/" page
    And I have a complete goal with a recommendation

  @US-25
  Scenario: A member adds the polished goal to the first empty square
    Given I am signed in
    And my Bingo card has goals in squares 0 and 1 and the rest are empty
    When I click "Add to BINGO" for the polished goal
    Then square 2 is saved with the polished goal text and the goal's category
    And the polished goal shows "✓ Added" instead of a button
    And I see "1 goal added to your card" listing the polished goal

  @US-25
  Scenario: A member adds several goals from one recommendation
    Given I am signed in
    And my Bingo card is empty
    When I click "Add to BINGO" for the polished goal
    And I click "Add to BINGO" for the first supporting goal
    Then I see "2 goals added to your card"
    And both goals show "✓ Added"

  @US-25
  Scenario: The FREE square is skipped
    Given I am signed in
    And my Bingo card has the free space on and squares 0 through 11 are filled
    When I click "Add to BINGO" for the polished goal
    Then square 13 is saved with the polished goal text

  @US-25
  Scenario: View your card
    Given I am signed in
    And I have added a goal to my card
    When I click "View your card"
    Then I am on the "/bingo" page

  @US-25
  Scenario: A save error is shown
    Given I am signed in
    And saving the card fails with "Could not save the card right now"
    When I click "Add to BINGO" for the polished goal
    Then I see "Could not save the card right now"

  @US-26
  Scenario: Guests are asked to sign in
    Given I am a guest
    Then each "Add" button reads "Sign in & add to BINGO card"
    When I click "Sign in & add to BINGO card" for the polished goal
    Then the Cognito sign-in popup opens
    And no card is saved

  @US-27
  Scenario: A full card asks which square to replace
    Given I am signed in
    And every non-FREE square on my Bingo card has a goal
    When I click "Add to BINGO" for the polished goal
    Then I see "Your board is full. Choose a square to replace, or cancel."
    And I see every square except FREE to choose from
    When I choose the square "Read 12 books"
    Then that square is saved with the polished goal text
    And the replace picker closes
    And the polished goal shows "✓ Added"

  @US-27
  Scenario: Cancelling the replace picker keeps the card unchanged
    Given I am signed in
    And every non-FREE square on my Bingo card has a goal
    When I click "Add to BINGO" for the polished goal
    And I click "Cancel"
    Then the replace picker closes
    And no card is saved

  @US-37
  Scenario: Adding a goal that earns a badge shows the celebration
    Given I am signed in
    And saving the card returns a new "Diagonal Bingo" badge
    When I click "Add to BINGO" for the polished goal
    Then the badge celebration opens showing "Diagonal Bingo"
