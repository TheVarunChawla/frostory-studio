import type { Metadata } from "next";
import { ReviewForm } from "@/app/reviews/review-form";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { getPublishedReviews } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Customer Reviews",
  "Read and submit Frostory Studio customer reviews for custom cakes, brownies, and desserts in Delhi NCR.",
  "/reviews"
);

export default async function ReviewsPage() {
  const reviews = await getPublishedReviews();

  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading eyebrow="Reviews" title="Sweet words from real celebrations" />
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <Card key={review.id}>
              <CardContent className="pt-5">
                <p className="text-primary">{"★".repeat(review.rating)}</p>
                <p className="mt-3 text-sm text-muted-foreground">{review.review}</p>
                <p className="mt-4 font-bold">{review.name}</p>
                <p className="text-xs text-muted-foreground">{review.occasion}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <ReviewForm />
          <div className="rounded-lg border bg-secondary/45 p-6">
            <h2 className="text-2xl font-black">Love your Frostory experience?</h2>
            <p className="mt-3 text-muted-foreground">A Google review helps new customers trust a home bakery before placing their first custom order.</p>
            <p className="mt-5 rounded-md border bg-background p-3 text-sm font-semibold">
              <a href="https://share.google/QuKQuTwfG8NPuxKpy" target="_blank" rel="noreferrer" className="underline">Review us on Google</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
