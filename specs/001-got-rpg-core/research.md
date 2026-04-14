# Research & Architecture Decisions: GOT RPG Core

**Feature**: [spec.md](./spec.md)
**Date**: 2026-04-13

## Summary of Research

This document outlines the technical decisions made for the GOT RPG Companion App to ensure it meets the requirements of a "Westeros Premium" feel and mobile responsiveness.

## Technology Decisions

### 1. Framework: Next.js (App Router)
- **Decision**: Use Next.js 14 with Server Components.
- **Rationale**: Provides excellent SEO, routing, and allows for server-side logic (like SQLite interaction) next to the frontend.
- **Alternatives**: Create React App (Deprecated/Legacy), Vite (Strong contender, but Next.js offers simpler server-side integration for SQLite).

### 2. Database & ORM: SQLite + Prisma
- **Decision**: SQLite for the database, Prisma for the ORM.
- **Rationale**: SQLite is zero-config and file-based, perfect for a local-first or small-scale RPG tool. Prisma provides type-safe queries and easy migrations.
- **Alternatives**: MongoDB (Overkill for relational RPG data), LocalStorage (Not suitable for complex relational data like Houses -> Characters).

### 3. Styling: TailwindCSS + Shadcn UI
- **Decision**: Tailwind for responsive layouts; Shadcn UI for accessible base components.
- **Rationale**: Rapid development of mobile-first views. Customizing Tailwind with "Westeros" tokens (custom colors, fonts) is straightforward.

## Implementation Patterns

### 1. Character Math Engine
- **Pattern**: A centralized `lib/chronicle-engine.ts` will handle all derived stat calculations. This ensures that the math is consistent between the UI and the Database.

### 2. Mobile-First RPG Sheets
- **Pattern**: Use a "Tabbed Dashboard" for mobile. Instead of a large A4-style sheet, users will toggle between "Combat", "Intrigue", "Gear", and "Lore" tabs.

### 3. Search indexing
- **Pattern**: Local search using simple keyword filtering on a pre-fetched JSON index for the "Quick Rules" feature.

## Unresolved Items / Risks
- **Asset Licensing**: Need to ensure icons and images (sigils) are CC or generated.
- **Device Sync**: Since it's SQLite, data is local to the server. For a purely "local" app, we'd need to consider PWA features.
