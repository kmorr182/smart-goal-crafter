@badges
Feature: Earning and sharing badges
  The API compares the card before and after each save and returns any newly earned badges.
  The app shows them in a celebration overlay.

  # --- Badge rules (enforced by smart-goal-crafter-api) --------------------
  # Lines are the 5 rows, 5 columns and 2 diagonals. While the FREE space is on, that
  # square always counts as completed, and as a wildcard for category badges.

  @US-37 @api-rule
  Scenario Outline: Shape badges
    Given I am signed in
    And I have already earned a line badge before
    When I finish the last goal in <shape>
    Then I earn the "<badge>" badge

    Examples:
      | shape                 | badge              |
      | a row                 | Horizontal Bingo   |
      | a column              | Vertical Bingo     |
      | a diagonal            | Diagonal Bingo     |
      | all four corners      | Four Corners       |
      | every square          | Full Card Blackout |

  @US-37 @api-rule
  Scenario: The first line ever also earns "First Goal Bingo"
    Given I am signed in
    And I have never earned a row, column, or diagonal badge
    When I finish the last goal in a row
    Then I earn the "Horizontal Bingo" and "First Goal Bingo" badges

  @US-37 @api-rule
  Scenario Outline: Category badges for a line of one category
    Given I am signed in
    And every goal in a row is in the "<category>" category
    When I finish the last goal in that row
    Then I earn the "Horizontal Bingo" and "<badge>" badges

    Examples:
      | category         | badge                  |
      | Health & Fitness | Health Hero            |
      | Career           | Career Crusher         |
      | Finance          | Finance Phenom         |
      | Learning         | Learning Legend        |
      | Relationships    | Relationship Rockstar  |
      | Personal         | Personal Pioneer       |
      | Spiritual        | Spiritual Sage         |
      | Philanthropy     | Pillar of Philanthropy |

  @US-37 @api-rule
  Scenario: Uncategorized lines earn no category badge
    Given every goal in a row is "Uncategorized"
    When I finish the last goal in that row
    Then I earn no category badge

  @US-37 @api-rule
  Scenario: The FREE square is a category wildcard
    Given the free space is on
    And the other 4 goals in the middle row are all "Finance"
    When I finish the last of those goals
    Then I earn the "Finance Phenom" badge

  @US-37 @api-rule
  Scenario: A line already complete before the save earns nothing new
    Given a row is already complete
    When I save a change to a goal elsewhere on the card
    Then I earn no badges

  # --- Celebration overlay -------------------------------------------------

  @US-38
  Scenario: A single badge celebration
    Given I am signed in
    And saving the card returns a new "Horizontal Bingo" badge earned in 2026
    When I mark a goal as finished on the "/bingo" page
    Then a "Badge earned" dialog opens with the heading "You earned a badge!"
    And it shows "Horizontal Bingo", "2026", and "Complete a full row on one card."
    And the "Close" button has focus

  @US-38
  Scenario: Several badges at once
    Given I am signed in
    And saving the card returns "Horizontal Bingo", "First Goal Bingo", and "Health Hero" badges
    When I mark a goal as finished on the "/bingo" page
    Then the dialog heading is "You earned 3 badges!"
    And all three badges are shown

  @US-38
  Scenario Outline: Closing the celebration
    Given the badge celebration is open
    When I <action>
    Then the badge celebration closes

    Examples:
      | action             |
      | click "Close"      |
      | press Escape       |

  # --- Sharing a badge -----------------------------------------------------

  @US-39
  Scenario: Native sharing where the browser supports sharing files
    Given my browser can share image files
    And the badge celebration is open for "Horizontal Bingo"
    Then I see only a "Share" button for the badge
    When I click "Share"
    Then the native share sheet opens with a "horizontal-bingo-2026.png" image and the text 'I just earned the "Horizontal Bingo" badge on Goal Bingo!'

  @US-39
  Scenario: Fallback sharing options
    Given my browser cannot share image files
    And the badge celebration is open for "Horizontal Bingo"
    Then I see "Download image", "Email", "Share on X", and "Share on Facebook" buttons
    And I see "Download the image to attach it — Facebook/X links can't carry it automatically."

  @US-39
  Scenario: Downloading the badge image
    Given my browser cannot share image files
    And the badge celebration is open for "Horizontal Bingo" earned in 2026
    When the badge image has been generated
    And I click "Download image"
    Then "horizontal-bingo-2026.png" is downloaded

  @US-39
  Scenario Outline: Sharing a badge to other services
    Given my browser cannot share image files
    And the badge celebration is open for "Horizontal Bingo"
    When I click "<button>"
    Then <result>

    Examples:
      | button            | result                                                                                     |
      | Email             | a mailto link opens with subject "Horizontal Bingo" and the share text in the body          |
      | Share on X        | a new tab opens to "https://twitter.com/intent/tweet" with the share text                   |
      | Share on Facebook | a new tab opens to "https://www.facebook.com/sharer/sharer.php" for "https://smartgoalcrafter.com" |
