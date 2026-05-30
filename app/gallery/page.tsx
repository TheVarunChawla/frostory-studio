import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery-grid";
import { SectionHeading } from "@/components/section-heading";
import { getGalleryItems } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Gallery",
  "Explore Frostory Studio birthday cakes, anniversary cakes, brownies, cupcakes, bento cakes, and seasonal specials in Delhi NCR.",
  "/gallery"
);

export default async function GalleryPage() {
  const items = await getGalleryItems();
  const categories = [...new Set(items.map((item) => item.category))];

  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading eyebrow="Gallery" title="Creations made for real celebrations">
          Search by flavour, filter by category, and open any design for details.
        </SectionHeading>
        <GalleryGrid items={items} categories={categories} />
      </div>
    </section>
  );
}
