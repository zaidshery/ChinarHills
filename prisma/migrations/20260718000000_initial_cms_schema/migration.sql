-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('SUPER_ADMIN', 'ADMIN', 'EDITOR');
CREATE TYPE "LeadStatus" AS ENUM ('NEW', 'CONTACTED', 'SITE_VISIT_BOOKED', 'FOLLOW_UP', 'CONVERTED', 'LOST');
CREATE TYPE "LeadSource" AS ENUM ('WEBSITE_HOME', 'WEBSITE_CONTACT');
CREATE TYPE "LeadEnquiryType" AS ENUM ('GENERAL', 'SITE_VISIT', 'PLOT_ENQUIRY', 'BROCHURE', 'LOCATION');
CREATE TYPE "PlotStatus" AS ENUM ('AVAILABLE', 'HOLD', 'BOOKED', 'SOLD');
CREATE TYPE "GalleryCategory" AS ENUM ('SITE_PHOTOS', 'CONSTRUCTION_PROGRESS', 'AMENITIES', 'LOCATION', 'LIFESTYLE');
CREATE TYPE "ConstructionCategory" AS ENUM ('SITE_PROGRESS', 'ROADS_INFRASTRUCTURE', 'AMENITIES', 'LANDSCAPING', 'GENERAL');
CREATE TYPE "SettingType" AS ENUM ('STRING', 'TEXT', 'URL', 'PHONE', 'JSON');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "email" VARCHAR(254) NOT NULL,
    "passwordHash" VARCHAR(255) NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'ADMIN',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "lastLoginAt" TIMESTAMPTZ(3),
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,
    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Lead" (
    "id" TEXT NOT NULL,
    "name" VARCHAR(80) NOT NULL,
    "phone" VARCHAR(20) NOT NULL,
    "email" VARCHAR(254),
    "enquiryType" "LeadEnquiryType" NOT NULL,
    "plotSizeSqFt" INTEGER NOT NULL,
    "preferredVisitDate" DATE,
    "message" TEXT,
    "source" "LeadSource" NOT NULL,
    "consentedAt" TIMESTAMPTZ(3) NOT NULL,
    "status" "LeadStatus" NOT NULL DEFAULT 'NEW',
    "adminNotes" TEXT,
    "dedupeKey" VARCHAR(64) NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,
    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Lead_plotSizeSqFt_allowed" CHECK ("plotSizeSqFt" IN (1000, 1500, 1800))
);

CREATE TABLE "Plot" (
    "id" TEXT NOT NULL,
    "plotNumber" VARCHAR(50) NOT NULL,
    "block" VARCHAR(50) NOT NULL,
    "sizeSqFt" INTEGER NOT NULL,
    "facing" VARCHAR(50),
    "price" DECIMAL(12,2),
    "status" "PlotStatus" NOT NULL DEFAULT 'AVAILABLE',
    "notes" TEXT,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,
    CONSTRAINT "Plot_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Plot_sizeSqFt_allowed" CHECK ("sizeSqFt" IN (1000, 1500, 1800))
);

CREATE TABLE "GalleryImage" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(150) NOT NULL,
    "altText" VARCHAR(250) NOT NULL,
    "imageUrl" VARCHAR(2048) NOT NULL,
    "objectKey" VARCHAR(1024),
    "category" "GalleryCategory" NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,
    CONSTRAINT "GalleryImage_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ConstructionUpdate" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(180) NOT NULL,
    "description" TEXT NOT NULL,
    "imageUrl" VARCHAR(2048) NOT NULL,
    "objectKey" VARCHAR(1024),
    "updateDate" DATE NOT NULL,
    "category" "ConstructionCategory" NOT NULL DEFAULT 'GENERAL',
    "published" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,
    CONSTRAINT "ConstructionUpdate_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Amenity" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(120) NOT NULL,
    "description" TEXT NOT NULL,
    "icon" VARCHAR(100),
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,
    CONSTRAINT "Amenity_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "FAQ" (
    "id" TEXT NOT NULL,
    "question" VARCHAR(250) NOT NULL,
    "answer" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,
    CONSTRAINT "FAQ_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "SiteSetting" (
    "id" TEXT NOT NULL,
    "key" VARCHAR(120) NOT NULL,
    "value" TEXT NOT NULL,
    "type" "SettingType" NOT NULL DEFAULT 'STRING',
    "label" VARCHAR(160),
    "isPublic" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,
    CONSTRAINT "SiteSetting_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE INDEX "User_role_idx" ON "User"("role");
CREATE INDEX "User_isActive_idx" ON "User"("isActive");
CREATE UNIQUE INDEX "Lead_dedupeKey_key" ON "Lead"("dedupeKey");
CREATE INDEX "Lead_phone_idx" ON "Lead"("phone");
CREATE INDEX "Lead_status_idx" ON "Lead"("status");
CREATE INDEX "Lead_source_idx" ON "Lead"("source");
CREATE INDEX "Lead_createdAt_idx" ON "Lead"("createdAt");
CREATE INDEX "Lead_phone_createdAt_idx" ON "Lead"("phone", "createdAt");
CREATE UNIQUE INDEX "Plot_plotNumber_key" ON "Plot"("plotNumber");
CREATE INDEX "Plot_status_idx" ON "Plot"("status");
CREATE INDEX "Plot_block_idx" ON "Plot"("block");
CREATE INDEX "Plot_sizeSqFt_idx" ON "Plot"("sizeSqFt");
CREATE INDEX "GalleryImage_category_idx" ON "GalleryImage"("category");
CREATE INDEX "GalleryImage_published_idx" ON "GalleryImage"("published");
CREATE INDEX "GalleryImage_published_sortOrder_idx" ON "GalleryImage"("published", "sortOrder");
CREATE INDEX "ConstructionUpdate_category_idx" ON "ConstructionUpdate"("category");
CREATE INDEX "ConstructionUpdate_published_idx" ON "ConstructionUpdate"("published");
CREATE INDEX "ConstructionUpdate_updateDate_idx" ON "ConstructionUpdate"("updateDate");
CREATE INDEX "Amenity_published_idx" ON "Amenity"("published");
CREATE INDEX "Amenity_published_sortOrder_idx" ON "Amenity"("published", "sortOrder");
CREATE INDEX "FAQ_published_idx" ON "FAQ"("published");
CREATE INDEX "FAQ_published_sortOrder_idx" ON "FAQ"("published", "sortOrder");
CREATE UNIQUE INDEX "SiteSetting_key_key" ON "SiteSetting"("key");
CREATE INDEX "SiteSetting_type_idx" ON "SiteSetting"("type");
CREATE INDEX "SiteSetting_isPublic_idx" ON "SiteSetting"("isPublic");
