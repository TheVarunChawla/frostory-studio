import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/lib/types";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link href={`/gallery?category=${category.slug}`} className="group block overflow-hidden rounded-lg border bg-card shadow-soft">
      <div className="relative aspect-[4/3]">
        <Image src={category.image} alt={category.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-bold">{category.title}</h3>
          <ArrowRight className="h-4 w-4 text-primary transition group-hover:translate-x-1" />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
        <p className="mt-4 text-sm font-semibold">Starts at Rs. {category.startingPrice}</p>
      </div>
    </Link>
  );
}
