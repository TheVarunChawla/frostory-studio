import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { blogPosts } from "@/lib/data";
import { pageMetadata } from "@/lib/seo"; import { whatsappUrl } from "@/lib/utils";

export const metadata: Metadata = pageMetadata(
  "Blog",
  "Cake stories, birthday ideas, anniversary inspiration, cake care tips and behind-the-oven notes from Frostory Studio.",
  "/blog"
);

export default function BlogPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading eyebrow="From the Studio" title="Cake stories, ideas and tips">
          Birthday ideas, anniversary inspiration, cake care tips and behind-the-oven notes from our kitchen.
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-3">
          {blogPosts.map((post) => (
            <Card key={post.slug}>
              <CardHeader>
                <p className="text-xs font-bold uppercase text-primary">{post.category}</p>
                <CardTitle>{post.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground"><p>{post.excerpt}</p><a className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground" href={whatsappUrl(`Hi Frostory Studio! I loved "${post.title}" and would like to order a cake like this.`)} target="_blank" rel="noreferrer">Order yours on WhatsApp</a></CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
