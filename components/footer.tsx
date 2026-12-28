import Link from "next/link";
import { Instagram, MessageCircle } from "lucide-react";
import { Logo } from "@/components/logo";
import { siteConfig } from "@/lib/seo";

export function Footer() {
  return (
    <footer className="border-t bg-secondary/45">
      <div className="container-page grid gap-8 px-4 py-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            100% eggless cakes, tea cakes, pastries and brownies made by Sheetal Soni in Patel Nagar, Delhi. Delivery across Delhi.
          </p>
        </div>
        <div className="grid gap-2 text-sm">
          <p className="font-bold">Explore</p>
          <Link href="/gallery">Gallery</Link>
          <Link href="/stories">Stories</Link>
          <Link href="/reviews">Reviews</Link>
          <Link href="/order">Order</Link>
        </div>
        <div className="grid gap-2 text-sm">
          <p className="font-bold">Connect</p>
          <a className="flex items-center gap-2" href={siteConfig.instagram} target="_blank" rel="noreferrer">
            <Instagram className="h-4 w-4" /> Instagram
          </a>
          <a className="flex items-center gap-2" href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          <p>Patel Nagar, Delhi</p>         
          <p>WhatsApp: +91 85952 78090</p>         
          <p>Open daily 10 AM - 10 PM</p>
        </div>
      </div>
    </footer>
  );
}
