import type { Metadata } from "next";
import Image from "next/image";
import { Heart, Sparkles, Timer, Wand2 } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { pageMetadata } from "@/lib/seo"; import { whatsappUrl } from "@/lib/utils";

export const metadata: Metadata = pageMetadata(
  "About Sheetal Soni",
  "Meet Sheetal Soni, founder of Frostory Studio, a warm home bakery serving custom cakes and desserts across Delhi NCR.",
  "/about"
);

const values = [
  ["Personal", "Every design begins with the person and occasion."],
  ["Fresh", "Small batches keep textures soft, flavours bright, and quality steady."],
  ["Honest", "Clear conversations on budget, timelines, delivery, and design feasibility."],
  ["Detailed", "Colours, notes, toppers, packaging, and handoff all matter."]
];

export default function AboutPage() {
  return (
    <>
      <section className="section bg-secondary/45">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1fr]">
          <div className="relative min-h-[420px] overflow-hidden rounded-lg border shadow-soft">
            <Image src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=1200&auto=format&fit=crop" alt="Home bakery counter" fill className="object-cover" priority />
          </div>
          <div className="self-center">
            <p className="mb-3 text-sm font-bold uppercase text-primary">Founder Story</p>
            <h1 className="text-balance text-4xl font-black md:text-6xl">Meet Sheetal Soni</h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Frostory Studio is Sheetal&apos;s home bakery for celebrations that deserve more than a standard cake. It brings together homemade warmth, thoughtful design, and the little stories that make a dessert feel made for one family.<span className="mt-6 block"><a className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-base font-semibold text-primary-foreground" href={whatsappUrl("Hi Frostory Studio! I would like to order a cake.")} target="_blank" rel="noreferrer">Order on WhatsApp</a></span>
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-8 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <Heart className="h-8 w-8 text-primary" />
              <CardTitle>Vision</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              To become Delhi NCR&apos;s most trusted story-driven home bakery for custom celebration cakes.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Wand2 className="h-8 w-8 text-primary" />
              <CardTitle>Mission</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              To translate memories, themes, and favourite flavours into handcrafted desserts that feel personal.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Sparkles className="h-8 w-8 text-primary" />
              <CardTitle>Philosophy</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Good cakes are not just pretty. They should arrive fresh, slice well, taste balanced, and carry the emotion of the occasion.
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="section bg-muted/55">
        <div className="container-page">
          <SectionHeading eyebrow="Values" title="The kitchen rules behind every order" />
          <div className="grid gap-4 md:grid-cols-4">
            {values.map(([title, text]) => (
              <Card key={title}>
                <CardContent className="pt-5">
                  <p className="font-bold">{title}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Timeline" title="From home kitchen to future-ready bakery brand" />
          <div className="mx-auto max-w-3xl space-y-4">
            {["Started with family celebrations", "Refined custom cakes and brownie boxes", "Built a story-first gallery and ordering workflow", "Preparing for ecommerce, payments, and customer accounts"].map((item, index) => (
              <div key={item} className="flex gap-4 rounded-lg border bg-card p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
                  <Timer className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold">Step {index + 1}</p>
                  <p className="text-sm text-muted-foreground">{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
