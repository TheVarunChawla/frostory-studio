"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/form-fields";
import type { GalleryItem } from "@/lib/types";

const pageSize = 6;

export function GalleryGrid({ items, categories }: { items: GalleryItem[]; categories: string[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");   useEffect(() => {     const slug = new URLSearchParams(window.location.search).get("category");     const map: Record<string, string> = {       "birthday-cakes": "Birthday Cakes",       "anniversary-cakes": "Anniversary Cakes",       brownies: "Brownies",       cupcakes: "Cupcakes",       "bento-cakes": "Bento Cakes",       "tea-cakes": "Tea Cakes",     };     if (slug && map[slug]) setCategory(map[slug]);   }, []);
  
  const [page, setPage] = useState(1);
  const [active, setActive] = useState<GalleryItem | null>(null);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesQuery = `${item.title} ${item.description} ${item.flavours.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesCategory = category === "All" || item.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [items, query, category]);

  const visible = filtered.slice(0, page * pageSize);

  return (
    <div className="space-y-8">
      <div className="grid gap-3 rounded-lg border bg-card p-4 md:grid-cols-[1fr_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search flavours, occasions, designs" className="pl-10" />
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", ...categories].map((item) => (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={category === item ? "default" : "outline"}
              onClick={() => {
                setCategory(item);
                setPage(1);
              }}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item)}
            className="group overflow-hidden rounded-lg border bg-card text-left shadow-soft"
          >
            <div className="relative aspect-[4/3]">
              <Image src={item.image} alt={item.alt} fill className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <p className="text-xs font-bold uppercase text-primary">{item.category}</p>
              <h3 className="mt-1 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              <p className="mt-4 text-sm font-semibold">Starts at Rs. {item.startingPrice}</p>
            </div>
          </button>
        ))}
      </div>

      {visible.length < filtered.length ? (
        <div className="text-center">
          <Button variant="outline" onClick={() => setPage((value) => value + 1)}>
            Load more
          </Button>
        </div>
      ) : null}

      {active ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/70 p-4" role="dialog" aria-modal="true">
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-lg bg-card">
            <Button className="absolute right-3 top-3 z-10" variant="secondary" size="icon" onClick={() => setActive(null)} aria-label="Close">
              <X className="h-5 w-5" />
            </Button>
            <div className="relative aspect-video">
              <Image src={active.image} alt={active.alt} fill className="object-cover" />
            </div>
            <div className="p-6">
              <p className="text-sm font-bold uppercase text-primary">{active.category}</p>
              <h3 className="mt-1 text-2xl font-black">{active.title}</h3>
              <p className="mt-3 text-muted-foreground">{active.description}</p>
              <p className="mt-4 text-sm">Flavours: {active.flavours.join(", ")}</p>
              <Button asChild className="mt-5">
                <a href={`/order?category=${encodeURIComponent(active.category)}`}>Order this style</a>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
