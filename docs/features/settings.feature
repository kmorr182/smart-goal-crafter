@settings
Feature: Settings
  Appearance for everyone; User Id and card sharing for members.

  # --- Appearance ------------------------------------------------------------

  @US-42
  Scenario: The theme toggle reflects the system theme by default
    Given my operating system prefers dark mode
    And I have never chosen a theme
    When I visit "/settings"
    Then the toggle is on and labelled "Dark mode"

  @US-42
  Scenario: Switching theme is remembered
    Given I am on the "/settings" page in light mode
    When I switch on the "Light mode" toggle
    Then the page switches to dark mode
    And the toggle is labelled "Dark mode"
    When I reload the page
    Then the page is still in dark mode

  # --- Sharing: guests -------------------------------------------------------

  @US-43
  Scenario: Guests are asked to sign in to share
    Given I am a guest
    When I visit "/settings"
    Then under "Sharing" I see "Sign in to pick a User Id and share your card."
    When I click "Sign in"
    Then the Cognito sign-in popup opens

  # --- User Id ---------------------------------------------------------------

  @US-43
  Scenario: A member without a User Id is asked to pick one
    Given I am signed in
    And I have no User Id
    When I visit "/settings"
    Then I see "Pick a User Id so friends can find you."
    And the "Save" button is disabled

  @US-43
  Scenario: Saving a User Id
    Given I am signed in
    And I have no User Id
    And I am on the "/settings" page
    When I type "pat_runs" into "your_userid"
    And I click "Save"
    Then I see "Your User Id: pat_runs"
    And I see the share form

  @US-43
  Scenario Outline: Invalid or taken User Ids are rejected
    Given I am signed in
    And I have no User Id
    And I am on the "/settings" page
    And the API rejects "<userId>" with "<error>"
    When I type "<userId>" into "your_userid"
    And I click "Save"
    Then I see "<error>"
    And I still see "Pick a User Id so friends can find you."

    Examples:
      | userId    | error                                                                                         |
      | ab        | userId must be 3-20 characters, start with a letter, and contain only letters, numbers, or underscores |
      | 1pat      | userId must be 3-20 characters, start with a letter, and contain only letters, numbers, or underscores |
      | pat-runs  | userId must be 3-20 characters, start with a letter, and contain only letters, numbers, or underscores |
      | taken_id  | That userId is already taken                                                                  |

  # --- Sharing my card -------------------------------------------------------

  @US-44
  Scenario: Share is only enabled after a successful lookup
    Given I am signed in with the User Id "pat_runs"
    And I am on the "/settings" page
    Then the "Look up" and "Share" buttons are disabled
    When I type "sam_lifts" into "friend_userid"
    Then the "Look up" button is enabled
    And the "Share" button is disabled

  @US-44
  Scenario: Looking up an unknown User Id
    Given I am signed in with the User Id "pat_runs"
    And no account has the User Id "nobody_here"
    And I am on the "/settings" page
    When I type "nobody_here" into "friend_userid"
    And I click "Look up"
    Then I see "No account found with that User Id."
    And the "Share" button is disabled

  @US-44
  Scenario: Sharing my card with a friend
    Given I am signed in with the User Id "pat_runs"
    And an account has the User Id "sam_lifts"
    And I am on the "/settings" page
    When I type "sam_lifts" into "friend_userid"
    And I click "Look up"
    And I click "Share"
    Then my card is shared with "sam_lifts"
    And "sam_lifts" appears in my shared list with an "Un-share" button
    And the "friend_userid" field is cleared

  @US-44
  Scenario: Editing the friend's User Id after a lookup requires a new lookup
    Given I am signed in with the User Id "pat_runs"
    And I have looked up "sam_lifts" successfully
    When I type "x" into "friend_userid"
    Then the "Share" button is disabled

  @US-44
  Scenario: Sharing with myself is rejected
    Given I am signed in with the User Id "pat_runs"
    And I am on the "/settings" page
    When I look up and share with "pat_runs"
    Then I see "You cannot share your card with yourself"

  @US-45
  Scenario: Nobody shared with yet
    Given I am signed in with the User Id "pat_runs"
    And I have not shared my card with anyone
    When I visit "/settings"
    Then I see "You haven't shared your card with anyone yet."

  @US-45
  Scenario: Un-sharing my card
    Given I am signed in with the User Id "pat_runs"
    And I have shared my card with "sam_lifts"
    And I am on the "/settings" page
    When I click "Un-share" next to "sam_lifts"
    Then my card is no longer shared with "sam_lifts"
    And "sam_lifts" is no longer in my shared list
