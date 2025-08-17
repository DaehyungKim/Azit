/*
  Warnings:

  - You are about to drop the `BoardTabs` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Boards` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Categories` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SubCategories` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."BoardTabs" DROP CONSTRAINT "BoardTabs_boardId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Boards" DROP CONSTRAINT "Boards_subCategoryId_fkey";

-- DropForeignKey
ALTER TABLE "public"."SubCategories" DROP CONSTRAINT "SubCategories_categoryId_fkey";

-- DropTable
DROP TABLE "public"."BoardTabs";

-- DropTable
DROP TABLE "public"."Boards";

-- DropTable
DROP TABLE "public"."Categories";

-- DropTable
DROP TABLE "public"."SubCategories";

-- CreateTable
CREATE TABLE "public"."Category" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Board" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "categoryId" INTEGER NOT NULL,

    CONSTRAINT "Board_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."BoardTab" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "boardId" INTEGER NOT NULL,

    CONSTRAINT "BoardTab_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Post" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "boardId" INTEGER NOT NULL,
    "boardTabId" INTEGER NOT NULL,

    CONSTRAINT "Post_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Board_categoryId_name_key" ON "public"."Board"("categoryId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "BoardTab_boardId_name_key" ON "public"."BoardTab"("boardId", "name");

-- AddForeignKey
ALTER TABLE "public"."Board" ADD CONSTRAINT "Board_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "public"."Category"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."BoardTab" ADD CONSTRAINT "BoardTab_boardId_fkey" FOREIGN KEY ("boardId") REFERENCES "public"."Board"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Post" ADD CONSTRAINT "Post_boardId_fkey" FOREIGN KEY ("boardId") REFERENCES "public"."Board"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Post" ADD CONSTRAINT "Post_boardTabId_fkey" FOREIGN KEY ("boardTabId") REFERENCES "public"."BoardTab"("id") ON DELETE SET NULL ON UPDATE CASCADE;
