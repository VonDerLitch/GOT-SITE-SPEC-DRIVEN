# Quickstart: GOT RPG Core

## Local Development Setup

### 1. Requirements
- Node.js 20.x or higher
- npm or pnpm

### 2. Installation
```bash
# Install dependencies
npm install

# Initialize Prisma (SQLite)
npx prisma generate
npx prisma db push
```

### 3. Running the App
```bash
# Start development server
npm run dev
```

### 4. Seeding Data
Common rules and Great Houses can be seeded using a script:
```bash
# Seed the database
npm run db:seed
```

## Structure Overview
- Access the site at `http://localhost:3000`.
- Use the `/rules` route for quick lookup.
- Use the `/character/new` route to create a character.
