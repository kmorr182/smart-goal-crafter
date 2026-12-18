@informational
Feature: Informational pages

  @US-47
  Scenario Outline: Informational pages load with their heading
    When I visit "<path>"
    Then I see the heading "<heading>"

    Examples:
      | path      | heading                                    |
      | /about    | A Little About Us and Why We Built This    |
      | /research | Backed by Research                         |
      | /faq      | What is a SMART goal?                      |

  @US-47
  Scenario: The FAQ answers common questions
    When I visit "/faq"
    Then I see the "Frequently asked questions" section
    And I see the questions:
      | What does SMART stand for?                    |
      | Is SMART Goal Crafter free to use?            |
      | Do I need to create an account?               |
      | Can I save or share the goal I create?        |
      | What if I'm not confident my goal is realistic? |

  @US-47
  Scenario: The FAQ publishes structured data for search engines
    When I visit "/faq"
    Then the page contains FAQPage structured data listing each question
