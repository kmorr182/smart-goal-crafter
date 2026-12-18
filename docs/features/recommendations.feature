@recommendations
Feature: Goal recommendations
  "Create recommendation" sends the goal to the API (POST /api/recommendations) and shows a
  polished sentence plus supporting goals.

  Background:
    Given I am on the "/" page
    And I have begun a goal with the idea "run a 5k race"

  @US-19
  Scenario Outline: The button is disabled until the goal is specific, measurable and dated
    Given the goal <specific> specific
    And the goal <measurable> measurable
    And the goal <dated> a target date
    Then the "Create recommendation" button is <state>

    Examples:
      | specific | measurable | dated    | state    |
      | is       | is not     | has      | disabled |
      | is       | is         | has no   | disabled |
      | is not   | is         | has      | disabled |
      | is       | is         | has      | enabled  |

  @US-19 @US-20
  Scenario: A successful recommendation shows the polished goal and supporting goals
    Given my goal is complete
    And the recommendation service returns:
      | polishedSentence  | Run a 5K race without stopping by March 1, 2027. |
      | supportingGoal    | Track your sleep for one week                    |
      | supportingReason  | Energy starts with rest.                         |
    When I click "Create recommendation"
    Then the button shows a loading state while waiting
    And I see a "Recommendation" section marked "Preview"
    And I see "Run a 5K race without stopping by March 1, 2027."
    And under "Consider setting these alongside it:" I see "Track your sleep for one week" with the reason "Energy starts with rest."

  @US-19
  Scenario: The request includes my answers
    Given my goal is complete
    When I click "Create recommendation"
    Then the recommendation request body includes my specific goal, measure, confidence, note, and target date
    And its "relevant" field equals my specific goal

  @US-21
  Scenario: Reviewing again after editing
    Given my goal is complete
    And I have received a recommendation
    Then the button reads "Review again"
    When I change "How do you plan to measure it?" to "finish in under 28 minutes"
    And I click "Review again"
    Then a new recommendation request is sent with the updated measure
    And the new recommendation replaces the old one

  @US-22
  Scenario Outline: Service errors are shown to the user
    Given my goal is complete
    And the recommendation service responds with status <status> and error "<error>"
    When I click "Create recommendation"
    Then I see the error "<message>"

    Examples:
      | status | error                                                    | message                                                  |
      | 503    | Recommendations are busy right now. Please try again later. | Recommendations are busy right now. Please try again later. |
      | 429    | Too many requests. Please try again later.               | Too many requests. Please try again later.               |
      | 502    | Could not get a recommendation right now                 | Could not get a recommendation right now                 |
      | 500    |                                                          | Request failed (500)                                     |

  @US-22
  Scenario: A network failure shows an error
    Given my goal is complete
    And the recommendation service is unreachable
    When I click "Create recommendation"
    Then I see an error message
    And the "Create recommendation" button is enabled again
