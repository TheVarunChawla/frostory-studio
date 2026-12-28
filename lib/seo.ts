export const siteConfig = {
  name: "Frostory Studio",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/frostory.studio",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "918595278090",
  founder: "Sheetal Soni",
  area: "Delhi NCR"
};

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Bakery", "LocalBusiness"],
  name: siteConfig.name,
  description: "Home bakery serving custom cakes, brownies, cupcakes, bento cakes, and celebration desserts in Delhi NCR.",
  founder: { "@type": "Person", name: siteConfig.founder },
  url: siteConfig.url,
  sameAs: [siteConfig.instagram],
  telephone: `+${siteConfig.whatsapp}`,
  areaServed: ["Delhi", "Noida", "Ghaziabad", "Gurugram", "Faridabad"],
  address: {
    "@type": "PostalAddress",
    addressRegion: "Delhi NCR",
    addressCountry: "IN"
  },
  servesCuisine: "Bakery",
  priceRange: "$$"
};

export function pageMetadata(title: string, description: string, path = "") {
  const url = `${siteConfig.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path || "/" },
    openGraph: { title, description, url },
    twitter: { title, description }
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
}
