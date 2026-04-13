# Feature Specification: GOT RPG Site Core

**Feature Branch**: `001-got-rpg-core`  
**Created**: 2026-04-13  
**Status**: Draft  
**Input**: User description: "estou criando um site de acesso rapido a regras importantes e criação de ficha de GOT bem como as regras gerais do jogo e uma parte para conhecer as casas de GOT"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Quick Rule Reference (Priority: P1)

As a player or Game Master, I want to quickly find specific game rules and mechanics during a session so that the game flow is not interrupted by long manual searches in the rulebook.

**Why this priority**: Essential for the "Quick Access" requirement. This is the primary utility of the site during live play.

**Independent Test**: Can be fully tested by searching for a specific term (e.g., "Combate") and receiving a concise rule summary instantly.

**Acceptance Scenarios**:

1. **Given** I am on the dashboard, **When** I type a keyword in the search bar, **Then** I see a list of related rules and mechanics.
2. **Given** I am viewing a rule, **When** I click a related term, **Then** I am taken to that term's detailed explanation.

---

### User Story 2 - Character Sheet Creation (Priority: P1)

As a player, I want to create and manage my GOT RPG character digitally, including automatic calculation of derived statistics (Health, Defense, Composure), so that I can focus on roleplaying rather than math.

**Why this priority**: Core interaction for players. Digital sheets are the most requested tool for modern RPGs.

**Independent Test**: Can be fully tested by creating a character, assigning Ability scores, and verifying that Defense and Health update automatically.

**Acceptance Scenarios**:

1. **Given** I am on the Character Creator, **When** I increase the "Agility" ability, **Then** the "Combat Defense" stat increases accordingly.
2. **Given** I have filled in my character details, **When** I refresh the page or return later, **Then** my character data is still present.

---

### User Story 3 - Great Houses Knowledge Base (Priority: P2)

As a user interested in the lore, I want to explore the history, sigils, and mottos of the Great Houses of Westeros so that I can better understand the political landscape of the game.

**Why this priority**: Enhances immersion and provides necessary context for character backgrounds and House creation.

**Independent Test**: Can be fully tested by browsing a gallery of Houses and viewing specific details for House Stark or Lannister.

**Acceptance Scenarios**:

1. **Given** I am in the "Houses" section, **When** I click on a House sigil, **Then** I see a detailed description of their history, motto, and current standing.

---

### Edge Cases

- **Mobile usage**: How does the character sheet display on a small screen during a physical session? (Should be responsive).
- **Offline access**: What happens if the user loses internet during a session? (Should work offline via service workers or simple caching if possible).
- **Data corruption**: How does the system handle invalid data in LocalStorage? (Should have a reset or repair option).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide a searchable database of core game mechanics (Abilities, Combat, Intriga).
- **FR-002**: Character Generator MUST automatically calculate:
    - **Health** (Constitution × 3)
    - **Composure** (Will × 3)
    - **Combat Defense** (Agility + Athletics + Awareness)
    - **Intrigue Defense** (Awareness + Cunning + Status)
- **FR-003**: System MUST allow users to save and load multiple character profiles using LocalStorage.
- **FR-004**: System MUST include a curated list of Great Houses with their sigils, mottos, and historical summaries.
- **FR-005**: System MUST include a dice roller supporting the Chronicle System d6 pool (counting 1s and 6s as needed).

### Key Entities *(include if feature involves data)*

- **Character**: Represents a player character. Attributes: Name, House, Abilities (1-7), Specialties, Derived Stats, Gear, Background.
- **House**: Represents a noble house. Attributes: Name, Sigil, Motto, History, Resources (Power, Fortune, Lands, etc.).
- **Rule**: Represents a game mechanic or reference entry. Attributes: Title, Description, Category, Tags.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can find any core rule in under 3 seconds using the global search.
- **SC-002**: A complete character (Abilities and basic info) can be generated in under 5 minutes.
- **SC-003**: All derived statistics update in real-time (under 100ms) when a base Ability is changed.
- **SC-004**: Character data is persisted correctly 100% of the time across browser restarts (unless cache is cleared).

## Assumptions

- **Chronicle System**: We assume the use of the "A Song of Ice and Fire RPG (Chronicle System)" by Green Ronin.
- **Client-Side Only**: v1 will be entirely client-side (no backend) for speed and privacy.
- **Language**: The initial interface will be in Portuguese (as per user input) but structured for easy localization.
- **Image Assets**: We will use generated or placeholder assets for House sigils if official ones are copyrighted.
