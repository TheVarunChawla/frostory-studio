"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, ImagePlus, MessageCircle, Send } from "lucide-react";
import type React from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/form-fields";
import { createClient } from "@/lib/supabase/client";
import { whatsappUrl } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Phone number is required"),
  email: z.string().email().optional().or(z.literal("")),
  deliveryArea: z.string().min(2, "Delivery area is required"),
  eventDate: z.string().min(1, "Event date is required"),
  category: z.string().min(1),
  flavor: z.string().min(1, "Choose a flavour"),
  weight: z.string().min(1),
  budget: z.string().min(1),
  occasion: z.string().min(1, "Tell us the occasion - birthday, anniversary, or just because!"),
  customMessage: z.string().optional(),
  memoryNote: z.string().optional(),
  instructions: z.string().optional()
});

type OrderFormValues = z.infer<typeof schema>;

const defaults: OrderFormValues = {
  name: "",
  phone: "",
  email: "",
  deliveryArea: "",
  eventDate: "",
  category: "Birthday Cakes",
  flavor: "Chocolate",
  weight: "1 kg",
  budget: "1500-2500",
  occasion: "",
  customMessage: "",
  memoryNote: "",
  instructions: ""
};

export function OrderForm({ initialCategory }: { initialCategory?: string }) {
  const [referenceFile, setReferenceFile] = useState<File | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<OrderFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { ...defaults, category: initialCategory ?? defaults.category }
  });

  async function onSubmit(values: OrderFormValues) {
    const hasSupabase = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (hasSupabase) {
      const supabase = createClient();
      const { data } = await supabase.from("orders").insert({
        customer_name: values.name,
        phone: values.phone,
        email: values.email || null,
        delivery_area: values.deliveryArea,
        event_date: values.eventDate,
        cake_category: values.category,
        flavor: values.flavor,
        weight: values.weight,
        budget: values.budget,
        custom_message: values.customMessage,
        special_instructions: values.instructions,
        occasion: values.occasion,
        memory_note: values.memoryNote,
        source: "Website"
      }).select("id").single();

      if (data?.id && referenceFile) {
        const path = `${data.id}/${Date.now()}-${referenceFile.name}`;
        const { data: upload } = await supabase.storage.from("uploads").upload(path, referenceFile);
        if (upload?.path) {
          await supabase.from("order_images").insert({
            order_id: data.id,
            image_url: upload.path,
            alt_text: `Reference image for ${values.name}`
          });
        }
      }
    }

    const message = `Hello Frostory Studio,

My name is ${values.name}

I would like to place an order.

Category: ${values.category}
Flavor: ${values.flavor}
Weight: ${values.weight}
Occasion: ${values.occasion}
Event Date: ${values.eventDate}

Delivery Area: ${values.deliveryArea}
Budget: ${values.budget}
Custom Message: ${values.customMessage || "None"}
Memory Note: ${values.memoryNote || "None"}

Please contact me.`;

    window.location.href = whatsappUrl(message);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 rounded-lg border bg-card p-5 shadow-soft md:grid-cols-2">
      <Field label="Customer Name" error={errors.name?.message}>
        <Input {...register("name")} placeholder="Your name" />
      </Field>
      <Field label="Phone Number" error={errors.phone?.message}>
        <Input {...register("phone")} placeholder="+91..." />
      </Field>
      <Field label="Email">
        <Input {...register("email")} placeholder="you@example.com" />
      </Field>
      <Field label="Delivery Area" error={errors.deliveryArea?.message}>
        <Input {...register("deliveryArea")} placeholder="Indirapuram, Noida, South Delhi..." />
      </Field>
      <Field label="Event Date" error={errors.eventDate?.message}>
        <div className="relative">
          <CalendarDays className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
          <Input type="date" {...register("eventDate")} className="pl-10" />
        </div>
      </Field>
      <Field label="Cake Category">
        <Select {...register("category")}>
          {["Birthday Cakes", "Anniversary Cakes", "Brownies", "Cupcakes", "Bento Cakes", "Tea Cakes"].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </Select>
      </Field>
      <Field label="Flavor" error={errors.flavor?.message}>
        <Select {...register("flavor")}>
          {["Chocolate", "Vanilla", "Red Velvet", "Pineapple", "Strawberry", "Butterscotch", "Custom"].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </Select>
      </Field>
      <Field label="Weight">
        <Select {...register("weight")}>
          {["500 g", "1 kg", "1.5 kg", "2 kg", "Custom"].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </Select>
      </Field>
      <Field label="Budget">
        <Select {...register("budget")}>
          {["Under 1000", "1000-1500", "1500-2500", "2500-4000", "4000+"].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </Select>
      </Field>
      <Field label="Occasion" error={errors.occasion?.message}>
        <Input {...register("occasion")} placeholder="Birthday, anniversary, proposal..." />
      </Field>
      <Field label="Custom Message">
        <Input {...register("customMessage")} placeholder="Happy Birthday..." />
      </Field>
      <Field label="Reference Image">
        <label className="flex h-11 cursor-pointer items-center gap-2 rounded-md border bg-background px-3 text-sm text-muted-foreground">
          <ImagePlus className="h-5 w-5" /> {referenceFile ? referenceFile.name : "Upload reference image"}
          <input type="file" className="sr-only" accept="image/*" onChange={(event) => setReferenceFile(event.target.files?.[0] ?? null)} />
        </label>
      </Field>
      <Field label="Memory Note" className="md:col-span-2">
        <Textarea {...register("memoryNote")} placeholder="A small story, inside joke, favourite colour, or memory to include." />
      </Field>
      <Field label="Special Instructions" className="md:col-span-2">
        <Textarea {...register("instructions")} placeholder="Diet preferences, delivery timing, design details..." />
      </Field>
      <div className="md:col-span-2">
        <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? <Send className="h-5 w-5 animate-pulse" /> : <MessageCircle className="h-5 w-5" />}
          Submit and open WhatsApp
        </Button>
      </div>
    </form>
  );
}

function Field({ label, error, className, children }: { label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <Label>{label}</Label>
      <div className="mt-2">{children}</div>
      {error ? <p className="mt-1 text-sm text-primary">{error}</p> : null}
    </div>
  );
}
