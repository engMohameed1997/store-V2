-- Written to be safe if `prisma db push` already applied these changes.

-- CreateTable
CREATE TABLE IF NOT EXISTS "product_colors" (
    "id" TEXT NOT NULL,
    "product_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "hex" TEXT NOT NULL,
    "image_url" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "product_colors_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX IF NOT EXISTS "product_colors_product_id_idx" ON "product_colors"("product_id");

-- AddForeignKey
DO $$ BEGIN
    ALTER TABLE "product_colors" ADD CONSTRAINT "product_colors_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- AlterTable
ALTER TABLE "cart_items" ADD COLUMN IF NOT EXISTS "color" TEXT;

-- AlterTable
ALTER TABLE "order_items" ADD COLUMN IF NOT EXISTS "color" TEXT;

-- DropIndex
DROP INDEX IF EXISTS "cart_items_cart_id_product_id_variant_id_key";

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "cart_items_cart_id_product_id_variant_id_color_key" ON "cart_items"("cart_id", "product_id", "variant_id", "color");
