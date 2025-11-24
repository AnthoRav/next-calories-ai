-- CreateTable
CREATE TABLE "MealCapture" (
    "id" TEXT NOT NULL,
    "photoUrl" TEXT NOT NULL,
    "storageKey" TEXT NOT NULL,
    "totalCalories" INTEGER NOT NULL,
    "analysisSummary" TEXT,
    "analysisItems" JSONB NOT NULL,
    "capturedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MealCapture_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "MealCapture_storageKey_key" ON "MealCapture"("storageKey");
