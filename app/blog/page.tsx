import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { blogPosts } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Blog",
  "Future-ready Frostory Studio blog architecture for cake stories, birthday ideas, anniversary ideas, cake care tips, and behind-the-oven posts.",
  "/blog"
);

export default function BlogPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading eyebrow="Future Ready" title="Blog architecture for organic growth">
          Categories are ready for Supabase-backed publishing when Frostory starts content marketing.
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-3">
          {blogPosts.map((post) => (
            <Card key={post.slug}>
              <CardHeader>
                <p className="text-xs font-bold uppercase text-primary">{post.category}</p>
                <CardTitle>{post.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{post.excerpt}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
