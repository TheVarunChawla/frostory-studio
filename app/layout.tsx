import type { Metadata } from "next";
import type React from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { JsonLd } from "@/components/json-ld";
import { businessJsonLd, siteConfig } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Frostory Studio | Home Bakery in Delhi NCR",
    template: "%s | Frostory Studio"
  },
  description:
    "Handcrafted cakes, brownies, cupcakes, and celebration desserts by Frostory Studio, a warm home bakery serving Delhi NCR.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: "Frostory Studio",
    title: "Frostory Studio | Every Celebration Has A Story",
    description: "Custom cakes and desserts made with love in Delhi NCR.",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Frostory Studio cakes" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Frostory Studio | Home Bakery in Delhi NCR",
    description: "Custom cakes and brownies for birthdays, anniversaries, and tiny beautiful moments."
  },
  keywords: [
    "Home Bakery Delhi",
    "Custom Cakes Delhi NCR",
    "Birthday Cakes Delhi",
    "Homemade Cakes Delhi",
    "Brownies Delhi NCR",
    "Eggless Cakes Delhi",
    "Custom Cakes Ghaziabad"
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <JsonLd data={businessJsonLd} />
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </ThemeProvider>
      </body>
    </html>
  );
}
