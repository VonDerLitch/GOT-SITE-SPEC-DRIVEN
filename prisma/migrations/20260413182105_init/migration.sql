-- CreateTable
CREATE TABLE "House" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "sigil" TEXT NOT NULL,
    "words" TEXT,
    "region" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Character" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "age" INTEGER NOT NULL,
    "gender" TEXT,
    "houseId" INTEGER NOT NULL,
    "agility" INTEGER NOT NULL DEFAULT 2,
    "animalHandling" INTEGER NOT NULL DEFAULT 2,
    "athletics" INTEGER NOT NULL DEFAULT 2,
    "awareness" INTEGER NOT NULL DEFAULT 2,
    "cunning" INTEGER NOT NULL DEFAULT 2,
    "deception" INTEGER NOT NULL DEFAULT 2,
    "endurance" INTEGER NOT NULL DEFAULT 2,
    "fighting" INTEGER NOT NULL DEFAULT 2,
    "healing" INTEGER NOT NULL DEFAULT 2,
    "knowledge" INTEGER NOT NULL DEFAULT 2,
    "language" INTEGER NOT NULL DEFAULT 2,
    "marksmanship" INTEGER NOT NULL DEFAULT 2,
    "persuasion" INTEGER NOT NULL DEFAULT 2,
    "status" INTEGER NOT NULL DEFAULT 2,
    "stealth" INTEGER NOT NULL DEFAULT 2,
    "survival" INTEGER NOT NULL DEFAULT 2,
    "thievery" INTEGER NOT NULL DEFAULT 2,
    "warfare" INTEGER NOT NULL DEFAULT 2,
    "will" INTEGER NOT NULL DEFAULT 2,
    "health" INTEGER NOT NULL DEFAULT 0,
    "composure" INTEGER NOT NULL DEFAULT 0,
    "combatDefense" INTEGER NOT NULL DEFAULT 0,
    "intrigueDefense" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Character_houseId_fkey" FOREIGN KEY ("houseId") REFERENCES "House" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Rule" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "category" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "tags" TEXT
);

-- CreateIndex
CREATE UNIQUE INDEX "House_name_key" ON "House"("name");
