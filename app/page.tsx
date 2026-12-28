import Image from "next/image";
import Link from "next/link";
import { CakeSlice, Heart, Leaf, MessageCircle, Sparkles, Truck, Wand2, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CategoryCard } from "@/components/category-card";
import { SectionHeading } from "@/components/section-heading";
import { categories, faqs, menuItems, reviews } from "@/lib/data";
import { getPublishedStories } from "@/lib/queries";
import { whatsappUrl } from "@/lib/utils";

const reasons: [LucideIcon, string][] = [
  [CakeSlice, "Freshly Baked"],
  [Wand2, "Customized Designs"],
  [Leaf, "Premium Ingredients"],
  [Heart, "Made With Love"],
  [Truck, "100% Eggless"],
  [Sparkles, "Attention To Detail"]
];

export default async function HomePage() {
  const stories = await getPublishedStories();

  return (
    <>
      <section className="overflow-hidden border-b bg-secondary/45">
        <div className="container-page grid min-h-[calc(100vh-4rem)] items-center gap-10 px-4 py-12 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="mb-4 inline-flex rounded-md bg-background px-3 py-1 text-sm font-bold text-primary">
              100% Eggless • Patel Nagar, Delhi
            </p>
            <h1 className="text-balance text-5xl font-black leading-tight md:text-7xl">Every Celebration Has A Story</h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              100% eggless cakes from Patel Nagar — 500g cakes from Rs. 399, custom cakes in 1 day, signature tea cakes, pastries, bentos and jar cakes delivered across Delhi.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="default">
                <a href={whatsappUrl("Hello Frostory Studio, I would like to place an order.")} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-5 w-5" /> Order on WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline">
                <Link href="/gallery">Explore Our Creations</Link>
              </Button>
            </div>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-lg border bg-card shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1400&auto=format&fit=crop"
              alt="Handcrafted celebration cake"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-lg bg-background/88 p-4 backdrop-blur">
              <p className="font-bold">Frosting + Story</p>
              <p className="text-sm text-muted-foreground">Personal desserts for birthdays, anniversaries, gifting, and small wins.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Creations" title="Choose a celebration starting point">
            Every order begins with the moment, the person, and the memory you want to keep.
          </SectionHeading>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Full Menu" title="Everything we bake, with prices">
            100% eggless. Order any item on WhatsApp — custom cakes need just 1 day notice.
          </SectionHeading>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {menuItems.map((group) => (
              <div key={group.category}>
                <h3 className="mb-3 font-black">{group.category}</h3>
                <ul className="space-y-2 text-sm">
                  {group.items.map(([name, price]) => (
                    <li key={name} className="flex items-baseline justify-between gap-3">
                      <a className="hover:underline" href={whatsappUrl(`Hello Frostory Studio, I would like to order: ${name} (Rs. ${price})`)} target="_blank" rel="noreferrer">{name}</a>
                      <span className="font-bold">Rs. {price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-muted/55">
        <div className="container-page">
          <SectionHeading eyebrow="Why Frostory" title="Warm home baking, handled professionally" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(([Icon, label]) => (
              <Card key={label}>
                <CardContent className="flex items-center gap-3 pt-5">
                  <span className="grid h-11 w-11 place-items-center rounded-md bg-primary/12 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="font-bold">{label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-8 lg:grid-cols-[0.8fr_1fr]">
          <div className="relative min-h-[360px] overflow-hidden rounded-lg border bg-card">
            <Image src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1200&auto=format&fit=crop" alt="Baker preparing dessert" fill className="object-cover" />
          </div>
          <div className="self-center">
            <p className="mb-2 text-sm font-bold uppercase text-primary">Meet Sheetal</p>
            <h2 className="text-balance text-3xl font-black md:text-4xl">A founder-first bakery made for memory-rich celebrations</h2>
            <p className="mt-5 text-muted-foreground">
              Frostory Studio began with Sheetal Soni&apos;s love for making celebrations feel personal. Every cake is discussed, designed, and finished with the care of a home kitchen and the discipline of a growing bakery brand.
            </p>
            <div className="mt-6 rounded-lg border bg-secondary/45 p-5">
              <p className="font-bold">Why Frostory exists</p>
              <p className="mt-2 text-sm text-muted-foreground">
                To turn reference images, family jokes, favourite flavours, and tiny emotional details into desserts people remember.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-secondary/45">
        <div className="container-page">
          <SectionHeading eyebrow="Stories" title="Every creation carries a memory" />
          <div className="grid gap-5 md:grid-cols-3">
            {stories.slice(0, 3).map((story) => (
              <Card key={story.id}>
                <CardHeader>
                  <p className="text-xs font-bold uppercase text-primary">{story.occasion}</p>
                  <CardTitle>{story.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{story.story}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <SectionHeading className="mx-0 text-left" eyebrow="Reviews" title="A bakery people trust with their celebrations" />
            <div className="grid gap-4 md:grid-cols-3">
              {reviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="pt-5">
                    <p className="text-primary">★★★★★</p>
                    <p className="mt-3 text-sm text-muted-foreground">{review.review}</p>
                    <p className="mt-4 font-bold">{review.name}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div className="rounded-lg border bg-card p-6 shadow-soft">
            <p className="font-bold">Instagram feed</p>
            <p className="mt-2 text-sm text-muted-foreground">Fresh bakes, new flavours and order updates — follow @frostory.studio on Instagram.</p>
            <Button asChild className="mt-5" variant="outline">
              <a href="https://www.instagram.com/frostory.studio" target="_blank" rel="noreferrer">Open Instagram</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="section"> 
        <div className="container-page"> 
          <SectionHeading eyebrow="FAQ" title="Good to know before you order" /> 
          <div className="grid gap-4 md:grid-cols-2"> 
            {faqs.map(([question, answer]) => ( <Card key={question}> <CardHeader> <CardTitle>{question}</CardTitle> </CardHeader> <CardContent> <p className="text-sm text-muted-foreground">{answer}</p> </CardContent> </Card> ))} </div> </div> 
      </section> <section className="section bg-primary text-primary-foreground">
        <div className="container-page flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-black">Planning a celebration?</h2>
            <p className="mt-2 opacity-90">Share the occasion, date, flavour, and reference. Frostory will help shape the cake story.</p>
          </div>
          <Button asChild variant="secondary">
            <Link href="/order">Start an order</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
