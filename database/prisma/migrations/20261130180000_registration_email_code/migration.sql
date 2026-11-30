CREATE TABLE "RegistrationEmailCode" (
    "email" TEXT NOT NULL,
    "digest" TEXT NOT NULL,
    "sentAt" TIMESTAMP(3) NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "RegistrationEmailCode_pkey" PRIMARY KEY ("email")
);
