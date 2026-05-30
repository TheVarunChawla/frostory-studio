import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Image, LayoutDashboard, MessageSquareText, Settings, Star, TrendingUp, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false }
};

const stats: [string, string, LucideIcon][] = [
  ["Total Orders", "0", LayoutDashboard],
  ["Upcoming Orders", "0", CalendarDays],
  ["Total Reviews", "0", Star],
  ["Monthly Leads", "0", TrendingUp]
];

const modules = [
  ["Orders Management", "Statuses, payments, calendar views, and 48-hour delivery highlights."],
  ["Gallery Management", "Create, edit, delete, upload images, and manage categories."],
  ["Story Management", "Publish memory-led stories with SEO fields and image galleries."],
  ["Review Management", "Approve, reject, delete, and surface published reviews."],
  ["Lead Management", "Track Website, Instagram, WhatsApp, Google Business, Referral, and Manual sources."],
  ["Business Settings", "WhatsApp, Instagram, Google review URL, hours, service areas, and profile links."]
];

export default async function AdminPage() {
  const hasSupabase = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  let authed = false;

  if (hasSupabase) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    authed = Boolean(data.user);
  }

  if (hasSupabase && !authed) {
    return (
      <section className="section">
        <div className="container-page max-w-xl">
          <Card>
            <CardHeader>
              <CardTitle>Admin login required</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Connect Supabase Auth and sign in with an admin account to access protected management tools.</p>
              <Button asChild className="mt-5">
                <Link href="/login">Go to login</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container-page">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase text-primary">Admin</p>
            <h1 className="text-4xl font-black">Frostory command center</h1>
            <p className="mt-2 text-muted-foreground">Architecture-ready dashboard for orders, reviews, stories, gallery, leads, and settings.</p>
          </div>
          <Button variant="outline">
            <Settings className="h-5 w-5" /> Business settings
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {stats.map(([label, value, Icon]) => (
            <Card key={label}>
              <CardContent className="pt-5">
                <Icon className="h-6 w-6 text-primary" />
                <p className="mt-4 text-3xl font-black">{value}</p>
                <p className="text-sm text-muted-foreground">{label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {modules.map(([title, text], index) => {
            const icons = [CalendarDays, Image, MessageSquareText, Star, TrendingUp, Settings];
            const Icon = icons[index];
            return (
              <Card key={title}>
                <CardHeader>
                  <Icon className="h-6 w-6 text-primary" />
                  <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">{text}</CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
