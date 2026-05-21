-- CreateEnum
CREATE TYPE "UserKind" AS ENUM ('USER', 'DEPUTY');

-- CreateEnum
CREATE TYPE "Sex" AS ENUM ('MALE', 'FEMALE');

-- CreateTable
CREATE TABLE "Region" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Region_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Assembly" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "link" TEXT NOT NULL,
    "news_link" TEXT NOT NULL,
    "laws_link" TEXT NOT NULL,

    CONSTRAINT "Assembly_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Constituency" (
    "id" TEXT NOT NULL,
    "assembly_id" TEXT NOT NULL,
    "number" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Fraction" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Fraction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Deputy" (
    "id" TEXT NOT NULL,
    "birth_year" INTEGER,
    "image_url" TEXT,
    "name" TEXT NOT NULL,
    "region_id" TEXT NOT NULL,
    "assembly_id" TEXT NOT NULL,
    "fraction_id" TEXT,
    "constituency_id" TEXT,
    "bio" TEXT,
    "email" TEXT,
    "news_link" TEXT,

    CONSTRAINT "Deputy_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "avatar_url" TEXT,
    "login" TEXT,
    "password" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "birth_date" TIMESTAMP(3),
    "sex" "Sex",
    "kind" "UserKind" NOT NULL DEFAULT 'USER',

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserSavedDeputy" (
    "user_id" TEXT NOT NULL,
    "deputy_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "UserSavedAssembily" (
    "user_id" TEXT NOT NULL,
    "assembly_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "UserDeputyRating" (
    "user_id" TEXT NOT NULL,
    "deputy_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "value" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "UserAssemblyRating" (
    "user_id" TEXT NOT NULL,
    "assembly_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "value" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "Comment" (
    "id" TEXT NOT NULL,
    "deputy_id" TEXT,
    "assembly_id" TEXT,
    "author_id" TEXT NOT NULL,
    "reply_to_id" TEXT,
    "message" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Comment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RefreshToken" (
    "user_id" TEXT NOT NULL,
    "token" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Constituency_id_key" ON "Constituency"("id");

-- CreateIndex
CREATE UNIQUE INDEX "UserDeputyRating_number_assemblyId_unique_constraint" ON "Constituency"("number", "assembly_id");

-- CreateIndex
CREATE UNIQUE INDEX "UserSavedDeputy_userId_deputyId_unique_constraint" ON "UserSavedDeputy"("user_id", "deputy_id");

-- CreateIndex
CREATE UNIQUE INDEX "UserSavedAssembly_userId_assemblyId_unique_constraint" ON "UserSavedAssembily"("user_id", "assembly_id");

-- CreateIndex
CREATE UNIQUE INDEX "UserDeputyRating_userId_deputyId_unique_constraint" ON "UserDeputyRating"("user_id", "deputy_id");

-- CreateIndex
CREATE UNIQUE INDEX "UserAssemblyRating_userId_deputyId_unique_constraint" ON "UserAssemblyRating"("user_id", "assembly_id");

-- CreateIndex
CREATE UNIQUE INDEX "RefreshTokens_userId_token_unique_constraint" ON "RefreshToken"("user_id", "token");

-- AddForeignKey
ALTER TABLE "Constituency" ADD CONSTRAINT "Constituency_assembly_id_fkey" FOREIGN KEY ("assembly_id") REFERENCES "Assembly"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Deputy" ADD CONSTRAINT "Deputy_region_id_fkey" FOREIGN KEY ("region_id") REFERENCES "Region"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Deputy" ADD CONSTRAINT "Deputy_assembly_id_fkey" FOREIGN KEY ("assembly_id") REFERENCES "Assembly"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Deputy" ADD CONSTRAINT "Deputy_constituency_id_fkey" FOREIGN KEY ("constituency_id") REFERENCES "Constituency"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Deputy" ADD CONSTRAINT "Deputy_fraction_id_fkey" FOREIGN KEY ("fraction_id") REFERENCES "Fraction"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserSavedDeputy" ADD CONSTRAINT "UserSavedDeputy_deputy_id_fkey" FOREIGN KEY ("deputy_id") REFERENCES "Deputy"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserSavedDeputy" ADD CONSTRAINT "UserSavedDeputy_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserSavedAssembily" ADD CONSTRAINT "UserSavedAssembily_assembly_id_fkey" FOREIGN KEY ("assembly_id") REFERENCES "Assembly"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserSavedAssembily" ADD CONSTRAINT "UserSavedAssembily_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserDeputyRating" ADD CONSTRAINT "UserDeputyRating_deputy_id_fkey" FOREIGN KEY ("deputy_id") REFERENCES "Deputy"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserDeputyRating" ADD CONSTRAINT "UserDeputyRating_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserAssemblyRating" ADD CONSTRAINT "UserAssemblyRating_assembly_id_fkey" FOREIGN KEY ("assembly_id") REFERENCES "Assembly"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserAssemblyRating" ADD CONSTRAINT "UserAssemblyRating_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Comment" ADD CONSTRAINT "Comment_reply_to_id_fkey" FOREIGN KEY ("reply_to_id") REFERENCES "Comment"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Comment" ADD CONSTRAINT "Comment_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Comment" ADD CONSTRAINT "Comment_assembly_id_fkey" FOREIGN KEY ("assembly_id") REFERENCES "Assembly"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Comment" ADD CONSTRAINT "Comment_deputy_id_fkey" FOREIGN KEY ("deputy_id") REFERENCES "Deputy"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RefreshToken" ADD CONSTRAINT "RefreshToken_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
