/**
 * Adds the three dates from the client's product list that the shop does not have yet.
 *
 *   npx tsx scripts/add-missing-dates.ts
 *
 * Each one is created as a hidden DRAFT with price 0, no stock and no pack sizes, so the
 * real price, sizes and photo are set in Admin → Products before it is published.
 * Safe to run more than once: a product whose SKU or slug already exists is left untouched.
 * Unlike prisma/seed-dates.ts, this never updates or deletes anything.
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const drafts = [
  {
    name: "Yellow Dry Dates",
    slug: "yellow-dry-dates",
    sku: "KDH-DR-YELLOW",
    category: "dry-dates",
    shortDescription: "Yellow dry dates from Khairpur.",
    tags: "dry dates,yellow dry dates,khairpur",
    image: "/images/dry-dates.jpg",
  },
  {
    name: "Brown Dry Dates",
    slug: "brown-dry-dates",
    sku: "KDH-DR-BROWN",
    category: "dry-dates",
    shortDescription: "Brown dry dates from Khairpur.",
    tags: "dry dates,brown dry dates,khairpur",
    image: "/images/card-dry.jpg",
  },
  {
    name: "Aseel Industrial Dates",
    slug: "aseel-industrial-dates",
    sku: "KDH-AS-IND",
    category: "aseel-dates",
    shortDescription: "Industrial grade Aseel dates from Khairpur.",
    tags: "aseel,industrial,khairpur",
    image: "/images/sorting.jpg",
  },
];

async function main() {
  for (const item of drafts) {
    const existing = await prisma.product.findFirst({
      where: { OR: [{ sku: item.sku }, { slug: item.slug }] },
      select: { name: true, status: true },
    });
    if (existing) {
      console.log(`skip     ${item.name} (already exists as "${existing.name}", ${existing.status})`);
      continue;
    }
    const category = await prisma.category.findUnique({ where: { slug: item.category }, select: { id: true } });
    if (!category) {
      console.log(`skip     ${item.name} (category "${item.category}" not found)`);
      continue;
    }
    await prisma.product.create({
      data: {
        name: item.name,
        slug: item.slug,
        sku: item.sku,
        brand: "Khairpur Dates House",
        categoryId: category.id,
        shortDescription: item.shortDescription,
        tags: item.tags,
        originalPrice: 0,
        stock: 0,
        status: "DRAFT",
        images: { create: [{ url: item.image, alt: item.name, sortOrder: 0 }] },
      },
    });
    console.log(`created  ${item.name} (DRAFT)`);
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
