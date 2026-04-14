# Data Model: GOT RPG Core

## Database Schema (Prisma / SQLite)

```prisma
// This is your Prisma schema file

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}

model House {
  id          Int      @id @default(autoincrement())
  name        String   @unique
  sigil       String   // Image URL or name
  words       String?
  region      String
  description String?
  characters  Character[]
  createdAt   DateTime @default(now())
}

model Character {
  id            Int     @id @default(autoincrement())
  name          String
  age           Int
  gender        String?
  houseId       Int
  house         House   @relation(fields: [houseId], references: [id])
  
  // Abilities (Base stats)
  agility       Int     @default(2)
  animalHandling Int    @default(2)
  athletics     Int     @default(2)
  awareness     Int     @default(2)
  cunning       Int     @default(2)
  deception     Int     @default(2)
  endurance     Int     @default(2)
  fighting      Int     @default(2)
  healing       Int     @default(2)
  knowledge     Int     @default(2)
  language      Int     @default(2)
  marksmanship  Int     @default(2)
  persuasion    Int     @default(2)
  status        Int     @default(2)
  stealth       Int     @default(2)
  survival      Int     @default(2)
  thievery      Int     @default(2)
  warfare       Int     @default(2)
  will          Int     @default(2)

  // Derived Stats (Calculated, but can be cached)
  health        Int     @default(0)
  composure     Int     @default(0)
  combatDefense Int     @default(0)
  intrigueDefense Int    @default(0)

  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

model Rule {
  id          Int      @id @default(autoincrement())
  category    String   // e.g., "Combat", "Intrigue", "Character Creation"
  title       String
  content     String   // Markdown content
  tags        String?  // Comma-separated
}
```

## Data Validation (Zod)

- `CharacterSchema`: Validates ability ranges (1-7) and required fields.
- `HouseSchema`: Validates unique names and required lore fields.
