import { galleryItems, reviews, stories } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";
import type { GalleryItem, Review, Story } from "@/lib/types";

function hasSupabaseEnv() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

export async function getPublishedStories(): Promise<Story[]> {
  if (!hasSupabaseEnv()) return stories;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("stories")
    .select("id,title,slug,customer_occasion,story,memory_notes,event_date,story_images(image_url)")
    .eq("status", "published")
    .order("event_date", { ascending: false })
    .limit(6);

  if (error || !data) return stories;
  return data.map((item) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    occasion: item.customer_occasion,
    story: item.story,
    memoryNotes: item.memory_notes ?? "",
    date: item.event_date,
    image: item.story_images?.[0]?.image_url ?? stories[0].image
  }));
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  if (!hasSupabaseEnv()) return galleryItems;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("gallery_items")
    .select("id,title,slug,description,starting_price,flavours,categories(name),gallery_images(image_url,alt_text)")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error || !data) return galleryItems;
  return data.map((item) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    category: getRelationName(item.categories) ?? "Custom Cakes",
    description: item.description,
    startingPrice: item.starting_price,
    flavours: item.flavours ?? [],
    image: item.gallery_images?.[0]?.image_url ?? galleryItems[0].image,
    alt: item.gallery_images?.[0]?.alt_text ?? item.title
  }));
}

function getRelationName(value: { name?: string } | { name?: string }[] | null | undefined) {
  return Array.isArray(value) ? value[0]?.name : value?.name;
}

export async function getPublishedReviews(): Promise<Review[]> {
  if (!hasSupabaseEnv()) return reviews;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("reviews")
    .select("id,name,rating,review,occasion")
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .limit(12);

  if (error || !data) return reviews;
  return data;
}
