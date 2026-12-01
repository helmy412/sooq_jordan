ALTER TABLE "ads"
  ALTER COLUMN "contact_phone" DROP NOT NULL,
  ADD COLUMN "contact_email" TEXT;
