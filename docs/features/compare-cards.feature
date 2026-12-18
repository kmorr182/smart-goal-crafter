@compare
Feature: Compare cards with a friend
  Friends who shared their card with me (GET /api/shared-with-me) can be shown side by side
  with my own card (GET /api/shared-card?ownerId=…).

  Background:
    Given I am signed in

  @US-46
  Scenario: Nobody has shared with me
    Given nobody has shared their card with me
    And I am on the "/bingo" page
    When I click "↔ Compare with a friend"
    Then I see "Nobody has shared their card with you yet."
    And the button reads "✕ Done comparing"

  @US-46
  Scenario: The first friend's card loads automatically
    Given "sam_lifts" and "alex_reads" have shared their cards with me
    And I am on the "/bingo" page
    When I click "↔ Compare with a friend"
    Then I see "sam_lifts" and "alex_reads" in the friends list
    And "sam_lifts" is selected
    And I see "Your card" next to "sam_lifts’s card"

  @US-46
  Scenario: Switching to another friend
    Given "sam_lifts" and "alex_reads" have shared their cards with me
    And I am comparing with "sam_lifts"
    When I click "alex_reads"
    Then I see "alex_reads’s card"
    And "alex_reads" is selected

  @US-46
  Scenario: The friend's card is read-only
    Given I am comparing with "sam_lifts"
    When I click a square on "sam_lifts’s card"
    Then no square drawer opens

  @US-46
  Scenario: My own card is still editable while comparing
    Given I am comparing with "sam_lifts"
    When I click an "Add a goal" square on "Your card"
    Then the square drawer opens

  @US-46
  Scenario: A friend's card that can't be loaded
    Given "sam_lifts" has shared their card with me
    And loading "sam_lifts"'s card fails with "Request failed (403)"
    And I am on the "/bingo" page
    When I click "↔ Compare with a friend"
    Then I see a dismissible error "Request failed (403)"
    And no friend is selected
    When I dismiss the error
    Then the error is gone

  @US-46
  Scenario: Finishing comparing
    Given I am comparing with "sam_lifts"
    When I click "✕ Done comparing"
    Then I see only my own card with the B I N G O letters
