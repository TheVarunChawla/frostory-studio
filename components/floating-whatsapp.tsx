import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/utils";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl("Hello Frostory Studio, I would like to place an order.")}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-soft transition hover:scale-105"
      aria-label="Order on WhatsApp"
      title="Order on WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
