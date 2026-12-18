@create-goal
Feature: Build a goal
  After "Begin", the builder asks what, when, how measured, & how confident and shows a live sentence.

  Background:
    Given I am on the "/" page
    And I have begun a goal with the idea "run a 5k"

  # --- Specific / category ---------------------------------------------------

  @US-15
  Scenario: "Use an example" fills in the category's example goal
    Given the "Health & Fitness" category is selected
    When I click "Use an example"
    Then the "Generally, what would you like to accomplish?" field contains "Run a 5K race without stopping"

  @US-15
  Scenario: The "what" field is limited to 280 characters
    When I type 300 characters into "Generally, what would you like to accomplish?"
    Then that field contains 280 characters

  @US-13
  Scenario: The category follows what I type until I pick one myself
    When I replace "Generally, what would you like to accomplish?" with "save $1000"
    Then the "Finance" category is selected
    When I replace "Generally, what would you like to accomplish?" with "read a book a month"
    Then the "Learning" category is selected

  @US-14
  Scenario: Picking a category stops auto-detection
    When I select the "Personal" category
    And I replace "Generally, what would you like to accomplish?" with "go to the gym 3 times a week"
    Then the "Personal" category is still selected

  @US-13
  Scenario: Clearing the "what" field resets the category
    When I clear "Generally, what would you like to accomplish?"
    Then the "Uncategorized" category is selected

  @US-13
  Scenario: The preview panel shows the category badge once there is a goal
    Then the preview panel shows a "Health & Fitness" badge

  # --- Time-bound ------------------------------------------------------------

  @US-18
  Scenario: Past dates cannot be picked
    Then the "Target date" field does not allow dates before today

  @US-18
  Scenario: Days remaining are shown for the chosen date
    When I set "Target date" to 30 days from today
    Then I see "30 days from today"

  # --- Measurable ------------------------------------------------------------

  @US-15
  Scenario: The measure field is limited to 200 characters
    When I type 250 characters into "How do you plan to measure it?"
    Then that field contains 200 characters

  # --- Achievable / confidence -----------------------------------------------

  @US-17
  Scenario: Confidence defaults to 5
    Then the confidence slider shows "5/10 · Ambitious but doable"

  @US-17
  Scenario Outline: Confidence labels and suggestions
    When I set the confidence slider to <value>
    Then the confidence slider shows "<value>/10 · <label>"
    And I see the suggestion "<suggestion>"

    Examples:
      | value | label                | suggestion                                                                                              |
      | 1     | A real stretch       | That's a big stretch. Consider breaking this into 2–3 smaller goals you can build momentum with first. |
      | 3     | A real stretch       | That's a big stretch. Consider breaking this into 2–3 smaller goals you can build momentum with first. |
      | 9     | Very confident       | This sounds very achievable. Consider raising the bar.                                                  |
      | 10    | Very confident       | This sounds very achievable. Consider raising the bar.                                                  |

  @US-17
  Scenario Outline: No suggestion in the healthy middle
    When I set the confidence slider to <value>
    Then the confidence slider shows "<value>/10 · <label>"
    And I see no confidence suggestion

    Examples:
      | value | label                |
      | 4     | Ambitious but doable |
      | 6     | Ambitious but doable |
      | 7     | Confident            |
      | 8     | Confident            |

  @US-17
  Scenario: The confidence summary includes my note
    When I set the confidence slider to 7
    And I type "a running buddy" into "Is there anything else you need to achieve this goal?"
    Then the preview panel shows "Confidence: 7/10 - Confident - a running buddy"

  # --- Live sentence ---------------------------------------------------------

  @US-16
  Scenario: The sentence shows placeholders for missing parts
    When I clear "Generally, what would you like to accomplish?"
    Then the goal sentence reads "In order to something specific, I will something measurable, by a target date."

  @US-16
  Scenario: The sentence fills in as I answer
    When I replace "Generally, what would you like to accomplish?" with "run a 5k race"
    And I type "finish a race in under 30 minutes" into "How do you plan to measure it?"
    And I set "Target date" to "2027-03-01"
    Then the goal sentence reads "In order to run a 5k race, I will finish a race in under 30 minutes, by Mar 1, 2027."

  @US-16
  Scenario: Parts need more than 4 characters to count as answered
    When I replace "Generally, what would you like to accomplish?" with "run"
    Then the goal sentence still shows "something specific"
