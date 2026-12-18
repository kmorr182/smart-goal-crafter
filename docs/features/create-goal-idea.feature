@create-goal
Feature: Start a goal from a rough idea
  The home page asks "I want to…" before revealing the goal builder.

  Background:
    Given I am on the "/" page

  @US-11
  Scenario: The Begin button needs at least 3 characters
    When I type "ab" into the idea field
    Then the "Begin" button is disabled
    When I type "c" into the idea field
    Then the "Begin" button is enabled

  @US-11
  Scenario: Whitespace alone does not count as an idea
    When I type "     " into the idea field
    Then the "Begin" button is disabled

  @US-11
  Scenario: The idea field is limited to 120 characters
    When I type 130 characters into the idea field
    Then the idea field contains 120 characters

  @US-11
  Scenario: Beginning reveals the goal builder
    Given the goal builder is not shown
    When I type "run a marathon" into the idea field
    And I click "Begin"
    Then the goal builder is shown
    And the "Generally, what would you like to accomplish?" field contains "run a marathon"
    And the live goal sentence bar is pinned to the top of the page

  @US-11
  Scenario: Pressing Enter also begins
    When I type "run a marathon" into the idea field
    And I press Enter
    Then the goal builder is shown

  @US-12
  Scenario Outline: Example idea notes fill in the idea field
    When I click the "<note>" idea note
    Then the idea field contains "<value>"

    Examples:
      | note                | value               |
      | Get in shape        | get in shape        |
      | Save for a house    | save for a house    |
      | Pick up a new hobby | pick up a new hobby |
      | Grow in my career   | grow in my career   |
      | Be a better friend  | be a better friend  |

  @US-12
  Scenario: The idea placeholder rotates while the field is empty and unfocused
    Given the idea field placeholder is "get healthier"
    When I wait 3 seconds
    Then the idea field placeholder is "save for a house"

  @US-13
  Scenario Outline: The idea is auto-categorised when I begin
    When I type "<idea>" into the idea field
    And I click "Begin"
    Then the "<category>" category is selected

    Examples:
      | idea                          | category         |
      | get in shape                  | Health & Fitness |
      | get a promotion at work       | Career           |
      | pay off my credit card debt   | Finance          |
      | learn spanish                 | Learning         |
      | spend time with family        | Relationships    |
      | start a journal               | Personal         |
      | pray every morning            | Spiritual        |
      | volunteer at a shelter        | Philanthropy     |
      | finish the thing              | Uncategorized    |
