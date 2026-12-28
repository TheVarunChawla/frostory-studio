import type { Metadata } from "next";
import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/app/contact/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { faqs } from "@/lib/data";
import { pageMetadata, siteConfig } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Contact",
  "Contact Frostory Studio on WhatsApp or Instagram for custom cakes, brownies, and desserts across Delhi NCR.",
  "/contact"
);

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading eyebrow="Contact" title="Start with the date, area, and occasion" />
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1fr]">
          <div className="grid gap-4">
            <Card>
              <CardContent className="grid gap-4 pt-5">
                <a className="flex items-center gap-3" href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-5 w-5 text-primary" /> +91 8595278090
                </a>
                <a className="flex items-center gap-3" href={siteConfig.instagram} target="_blank" rel="noreferrer">
                  <Instagram className="h-5 w-5 text-primary" /> @frostory.studio
                </a>
                <p className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" /> <a href="mailto:frostory.studio@gmail.com" className="hover:underline">frostory.studio@gmail.com</a>
                </p>
                <p className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" /> Delhi, Noida, Ghaziabad, Gurugram, Faridabad
                </p>
              </CardContent>
            </Card>
            <div className="min-h-64 rounded-lg border bg-secondary/45 p-6">
              <p className="font-bold">Find us on Google</p>
              <p className="mt-2 text-sm text-muted-foreground">See our listing, reviews and directions on Google Maps.</p><a className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground" href="https://share.google/QuKQuTwfG8NPuxKpy" target="_blank" rel="noreferrer"><MapPin className="h-4 w-4" /> Find us on Google Maps</a>             <a className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground" href="https://share.google/QuKQuTwfG8NPuxKpy" target="_blank" rel="noreferrer"><MapPin className="h-4 w-4" /> Find us on Google Maps</a>
            </div>
          </div>
          <ContactForm />
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {faqs.map(([question, answer]) => (
            <Card key={question}>
              <CardContent className="pt-5">
                <p className="font-bold">{question}</p>
                <p className="mt-2 text-sm text-muted-foreground">{answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
