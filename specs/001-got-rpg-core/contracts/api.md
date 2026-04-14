# API Contracts: GOT RPG Core

## Character Endpoints

### `GET /api/characters`
- **Description**: List all saved characters.
- **Response**: `Array<CharacterSchema>`

### `POST /api/characters`
- **Description**: Create a new character.
- **Request Body**: `CharacterCreateSchema`
- **Response**: `CharacterSchema`

### `PATCH /api/characters/[id]`
- **Description**: Update character stats.
- **Request Body**: `Partial<CharacterSchema>`

## Rules Endpoints

### `GET /api/rules`
- **Description**: Search or list rules.
- **Query params**: `?q=searchterm&category=combat`
- **Response**: `Array<RuleSchema>`

## Houses Endpoints

### `GET /api/houses`
- **Description**: List all Great Houses.
- **Response**: `Array<HouseSchema>`
