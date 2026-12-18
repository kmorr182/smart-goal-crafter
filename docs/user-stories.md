# SMART Goal Crafter — User Stories

User stories for every user-facing feature of the web app.
Each story has an ID (`US-xx`) that the Gherkin feature files in [`docs/features/`](features/) reference
with a matching tag (e.g. `@US-08`), so every scenario traces back to a story and vice versa.

**Personas**

| Persona | Meaning |
| --- | --- |
| **Visitor** | Anyone using the app, signed in or not. |
| **Guest** | A visitor who is not signed in. |
| **Member** | A visitor signed in through Cognito. |
| **Friend** | Another Member who has shared their Goal Bingo card with the current Member. |

Notes on scope:

- Badge *rules* (which lines earn which badge) are enforced by `smart-goal-crafter-api`. They're
  documented here because users experience them, but the front end only displays what the API returns.
- Sign-in itself happens on the Cognito hosted UI (a popup), which is outside this app.

---

## Epic 1 — Navigation & site shell

| ID | Story | Feature file |
| --- | --- | --- |
| US-01 | As a **Visitor**, I want a persistent navigation bar with links to Create Goal, Goal Bingo, and Achievements, so that I can move between the main areas of the app from any page. | `navigation.feature` |
| US-02 | As a **Visitor**, I want an "About" dropdown containing About Us, Research, and FAQ, so that I can learn about the app without cluttering the main navigation. | `navigation.feature` |
| US-03 | As a **Visitor on a small screen**, I want a menu button that reveals every navigation link, so that I can navigate when the full nav bar doesn't fit. | `navigation.feature` |
| US-04 | As a **Visitor**, I want unknown URLs to send me back to the home page, so that I never land on a broken page. | `navigation.feature` |
| US-05 | As a **Visitor**, I want each page to have a descriptive browser title, so that I can tell tabs apart and search engines index the pages correctly. | `navigation.feature` |
| US-06 | As a **Visitor**, I want a footer with a "Buy me a coffee" link and a sitemap link, so that I can support the creator and find every page. | `navigation.feature` |
| US-07 | As a **Visitor**, I want to see a visual difference in the navigation tabs for the current page that I'm on, so that I always know where I am in the app. | `navigation.feature` |

## Epic 2 — Account

| ID | Story | Feature file |
| --- | --- | --- |
| US-08 | As a **Guest**, I want a "Sign in" option in the settings (gear) menu, so that I can create an account or sign in to save my progress. | `account.feature` |
| US-09 | As a **Member**, I want the settings menu to show my email and quick links to Achievements and Options, so that I can confirm which account I'm using and get to my personal pages. | `account.feature` |
| US-10 | As a **Member**, I want to sign out and be returned to the page I was on, so that nobody else using this device can see or change my goals and I don't lose my place. | `account.feature` |

## Epic 3 — Create a goal

| ID | Story | Feature file |
| --- | --- | --- |
| US-11 | As a **Visitor**, I want to start from a rough idea ("I want to…"), so that I don't need a fully-formed goal before I begin. | `create-goal-idea.feature` |
| US-12 | As a **Visitor**, I want clickable example ideas, so that I have a starting point when I don't know what to write. | `create-goal-idea.feature` |
| US-13 | As a **Visitor**, I want my idea to be automatically sorted into a category (Health & Fitness, Career, Finance, Learning, Relationships, Personal, Spiritual, Philanthropy, or Uncategorized when nothing matches), so that my goal gets relevant examples and colours without extra work. | `create-goal-idea.feature`, `create-goal-builder.feature` |
| US-14 | As a **Visitor**, I want to pick a category myself, so that a wrong auto-detected category doesn't stick. | `create-goal-builder.feature` |
| US-15 | As a **Visitor**, I want guided questions for what, when, how measured, & how confident, so that the goal I end up with is well formed. | `create-goal-builder.feature` |
| US-16 | As a **Visitor**, I want a live "In order to…, I will…, by…" sentence that fills in as I answer, so that I can see my goal take shape. | `create-goal-builder.feature` |
| US-17 | As a **Visitor**, I want feedback when my confidence is very low or very high, so that I can right-size my goal. | `create-goal-builder.feature` |
| US-18 | As a **Visitor**, I want to only pick a target date from today onward, and see how many days away it is, so that my goal is time-bound and realistic. | `create-goal-builder.feature` |

## Epic 4 — Recommendations

| ID | Story | Feature file |
| --- | --- | --- |
| US-19 | As a **Visitor**, I want to request a recommendation once my goal is specific, measurable and dated, so that I get a polished version of my goal. | `recommendations.feature` |
| US-20 | As a **Visitor**, I want supporting goal ideas alongside the recommendation, so that I can set smaller goals that help me reach the main one. | `recommendations.feature` |
| US-21 | As a **Visitor**, I want to re-run the recommendation after changing my answers, so that the suggestion reflects my latest edits. | `recommendations.feature` |
| US-22 | As a **Visitor**, I want a clear error message when a recommendation can't be generated, so that I know to try again. | `recommendations.feature` |

## Epic 5 — Share a goal

| ID | Story | Feature file |
| --- | --- | --- |
| US-23 | As a **Visitor**, I want to share my goal by email, on X, or by copying the text, so that friends can hold me accountable. | `share-goal.feature` |
| US-24 | As a **Visitor**, I want the shared text to use the polished recommendation when I have one, so that I share the best version of my goal. | `share-goal.feature` |

## Epic 6 — Goal Bingo card

| ID | Story | Feature file |
| --- | --- | --- |
| US-25 | As a **Member**, I want to add a recommended goal (or any supporting goal) to my Bingo card in one click, so that I can track it alongside my other goals. | `add-to-bingo.feature` |
| US-26 | As a **Guest**, I want to be prompted to sign in when I try to add a goal to my card, so that my card can be saved to my account. | `add-to-bingo.feature`, `bingo-goal-helper.feature` |
| US-27 | As a **Member with a full card**, I want to choose which square to replace when adding a new goal, so that I never silently lose an existing goal. | `add-to-bingo.feature`, `bingo-goal-helper.feature` |
| US-28 | As a **Member**, I want my Bingo card to load automatically (and be created for me the first time), so that I can start using it right away. | `goal-bingo-board.feature` |
| US-29 | As a **Guest**, I want to see and explore an empty Bingo card, so that I understand the feature before signing in. | `goal-bingo-board.feature`, `goal-bingo-square.feature` |
| US-30 | As a **Member**, I want to type a goal directly into any square and save it, so that I can fill my card without the full goal builder. | `goal-bingo-square.feature` |
| US-31 | As a **Member**, I want to edit a goal's text and category, or cancel my edits, so that my card stays accurate. | `goal-bingo-square.feature` |
| US-32 | As a **Member**, I want to be asked whether to save unsaved changes before switching squares, so that I don't lose edits by accident. | `goal-bingo-square.feature`, `bingo-goal-helper.feature` |
| US-33 | As a **Member**, I want to mark a goal as finished (and undo that), so that my card reflects my real progress. | `goal-bingo-square.feature` |
| US-34 | As a **Member**, I want to turn the FREE space on or off, so that I can choose between a classic Bingo card and 25 real goals. | `goal-bingo-board.feature` |
| US-35 | As a **Visitor**, I want a running count of completed and empty squares, so that I can see my progress at a glance. | `goal-bingo-board.feature` |
| US-36 | As a **Member**, I want a "Help me create a goal" helper on the Bingo page, so that I can build goals and add them to my card without leaving it. | `bingo-goal-helper.feature` |

## Epic 7 — Badges & achievements

| ID | Story | Feature file |
| --- | --- | --- |
| US-37 | As a **Member**, I want to earn badges when I complete lines, four corners, or the whole card, so that finishing goals feels rewarding. | `badges.feature`, `add-to-bingo.feature` |
| US-38 | As a **Member**, I want a celebration when I earn badges, showing every badge earned at once, so that I notice and enjoy the achievement. | `badges.feature` |
| US-39 | As a **Member**, I want to share a badge (native share, image download, email, X, Facebook), so that I can celebrate with others. | `badges.feature` |
| US-40 | As a **Member**, I want an Achievements page with all my badges grouped by year, newest year first, so that I can look back on my progress. | `achievements.feature` |
| US-41 | As a **Guest**, I want the Achievements page to tell me to sign in, so that I know why I can't see any badges. | `achievements.feature` |

## Epic 8 — Settings & social

| ID | Story | Feature file |
| --- | --- | --- |
| US-42 | As a **Visitor**, I want to switch between light and dark mode, and have my choice remembered, so that the app is comfortable to use. | `settings.feature` |
| US-43 | As a **Member**, I want to choose a unique User Id, so that friends can find me. | `settings.feature` |
| US-44 | As a **Member**, I want to look up a friend's User Id and share my card with them, so that they can follow my progress. | `settings.feature` |
| US-45 | As a **Member**, I want to see who I've shared my card with and un-share it, so that I stay in control of who sees my goals. | `settings.feature` |
| US-46 | As a **Member**, I want to compare my card side by side with a Friend's card, so that we can motivate each other. | `compare-cards.feature` |

## Epic 9 — Informational pages

| ID | Story | Feature file |
| --- | --- | --- |
| US-47 | As a **Visitor**, I want an About page, a Research page, and an FAQ explaining SMART goals, so that I understand and trust the method behind the app. | `informational-pages.feature` |

---

## Observations made while writing these

Things the stories surfaced that may be worth a look (not changed — flagged for you to decide):

1. **Target date minimum uses UTC.** `todayIso()` in `src/utils/date.ts` uses `toISOString()`, so in
   the evening in US time zones the date picker's minimum is already *tomorrow*. US-18 is written as
   "from today onward"; a Cypress test pinned to a late-evening clock would catch this.
2. **Achievements flashes the sign-in prompt for Members.** While `auth.isLoading` is true the page
   renders the Guest "Sign in" prompt before switching to the badges. Same pattern on Settings.
3. **US-10 describes behaviour the app doesn't have yet.** Signing out currently always returns to
   `/bingo` (`signOutRedirect()` in `src/components/SettingsButton.tsx`). The story now asks for a
   return to the page the Member was on, so its scenarios will fail until that code changes. The
   new return URLs would also need adding to the Cognito app client's allowed sign-out URLs.
