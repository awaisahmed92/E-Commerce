import { requireAuth } from "@/lib/auth-helpers";
import { listSections } from "@/services/cms.service";
import prisma from "@/lib/db";
import HomepageClient from "@/components/admin/HomepageClient";
import { heroDefaults } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function AdminHomepagePage() {
  await requireAuth();
  const hero = await prisma.homepageSection.findFirst({ where: { type: "HERO" } });
  if (!hero) {
    await prisma.homepageSection.create({
      data: {
        type: "HERO",
        title: heroDefaults.title,
        subtitle: heroDefaults.subtitle,
        buttonText: heroDefaults.buttonText,
        buttonLink: heroDefaults.buttonLink,
        configJson: JSON.stringify({
          eyebrow: heroDefaults.eyebrow,
          tagline: heroDefaults.tagline,
          button2Text: heroDefaults.button2Text,
          button2Link: heroDefaults.button2Link,
          slides: [],
          heroReady: false,
        }),
        displayOrder: 0,
        isActive: true,
      },
    });
  }

  const [sections, products, categories] = await Promise.all([
    listSections(),
    prisma.product.findMany({ where: { status: "ACTIVE" }, select: { id: true, name: true }, orderBy: { name: "asc" } }),
    prisma.category.findMany({ where: { isActive: true, parentId: null }, select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ]);
  return (
    <HomepageClient
      sections={JSON.parse(JSON.stringify(sections))}
      products={products}
      categories={categories}
    />
  );
}
