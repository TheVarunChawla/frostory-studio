import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { pageMetadata } from "@/lib/seo";
import { OrderForm } from "./order-form";

export const metadata: Metadata = pageMetadata(
  "Order Custom Cakes",
  "Place a custom cake, brownie, cupcake, or bento cake enquiry with Frostory Studio and continue on WhatsApp.",
  "/order"
);

export default function OrderPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading eyebrow="Order" title="Tell Frostory what you are celebrating">
          Your enquiry is saved when Supabase is connected, then WhatsApp opens with a prefilled message.
        </SectionHeading>
        <OrderSearchForm searchParams={searchParams} />
      </div>
    </section>
  );
}

async function OrderSearchForm({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const params = await searchParams;
  return <OrderForm initialCategory={params.category} />;
}
