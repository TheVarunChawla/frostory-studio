import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { getPublishedStories } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import { formatDate, whatsappUrl } from "@/lib/utils";

export const metadata: Metadata = pageMetadata(
  "Cake Stories",
  "Read Frostory Studio cake stories and customer memories from birthdays, proposals, anniversaries, and gifting moments.",
  "/stories"
);

export default async function StoriesPage() {
  const stories = await getPublishedStories();

  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading eyebrow="Stories" title="Every creation has a story">
          Real cakes, real celebrations - and the memories baked into every one. Loved a story? Order yours on WhatsApp.
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <Card key={story.id} className="overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image src={story.image} alt={story.title} fill className="object-cover" />
              </div>
              <CardContent className="pt-5">
                <p className="text-xs font-bold uppercase text-primary">{story.occasion} | {formatDate(story.date)}</p>
                <h2 className="mt-2 text-xl font-black">{story.title}</h2>
                <p className="mt-3 text-sm text-muted-foreground">{story.story}</p>
                <p className="mt-4 rounded-md bg-secondary/55 p-3 text-sm">{story.memoryNotes}</p><a className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground" href={whatsappUrl(`Hi Frostory Studio! I loved the story "${story.title}" and would like to order a cake like this.`)} target="_blank" rel="noreferrer">Order yours on WhatsApp</a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
