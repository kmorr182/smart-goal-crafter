@goal-bingo
Feature: Goal Bingo board
  A 5×5 card of goals. Members' cards are stored by the API (GET/PUT /api/bingo-card);
  guests get an unsaved, empty card to explore.

  @US-28
  Scenario: A member's card loads
    Given I am signed in
    And my saved Bingo card has "Run a 5K race" in square 0
    When I visit "/bingo"
    Then I briefly see "Loading your card…"
    And I see the "Goal Bingo" heading with the letters B I N G O
    And square 0 shows "Run a 5K race"

  @US-28
  Scenario: A first-time member gets a new blank card created
    Given I am signed in
    And I have no saved Bingo card
    When I visit "/bingo"
    Then a new blank card with the free space on is saved for me
    And I see 24 "Add a goal" squares and one "FREE" square

  @US-28
  Scenario: A load error is shown
    Given I am signed in
    And loading the card fails with "Could not load the card right now"
    When I visit "/bingo"
    Then I see "Could not load the card right now Please refresh the page to try again."

  @US-29
  Scenario: Guests see an empty card without calling the API
    Given I am a guest
    When I visit "/bingo"
    Then I see 24 "Add a goal" squares and one "FREE" square
    And no Bingo card request is made
    And I do not see "Compare with a friend"

  @US-35
  Scenario: Progress counts
    Given I am signed in
    And my card has the free space on, 6 goals, and 2 of them are finished
    When I visit "/bingo"
    Then I see "3 of 25 completed · 18 empty squares left"

  @US-35
  Scenario: The FREE square counts as completed but not empty
    Given I am signed in
    And my card is blank with the free space on
    When I visit "/bingo"
    Then I see "1 of 25 completed · 24 empty squares left"

  @US-34
  Scenario: Turning the free space off
    Given I am signed in
    And my card is blank with the free space on
    And I am on the "/bingo" page
    When I switch off "Include a free space"
    Then the card is saved with the free space off
    And the FREE space square shows "Add a goal"
    And I see "0 of 25 completed · 25 empty squares left"

  @US-34
  Scenario: Turning the free space back on restores what was underneath
    Given I am signed in
    And my card has the free space off and "Meditate daily" in the FREE space square
    And I am on the "/bingo" page
    When I switch on "Include a free space"
    Then the FREE space square shows "FREE"
    When I switch off "Include a free space"
    Then the FREE space square shows "Meditate daily"

  @US-34
  Scenario: Turning on the free space closes the FREE space square's drawer
    Given I am signed in
    And my card has the free space off
    And I have the FREE space square selected
    When I switch on "Include a free space"
    Then the square drawer closes

  @US-34
  Scenario: Guests are asked to sign in when toggling the free space
    Given I am a guest
    And I am on the "/bingo" page
    When I switch off "Include a free space"
    Then the Cognito sign-in popup opens

  @US-29
  Scenario: The FREE square cannot be selected
    Given I am on the "/bingo" page
    When I click the "FREE" square
    Then no square drawer opens
