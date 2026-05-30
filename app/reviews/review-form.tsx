"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Star } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/form-fields";
import { createClient } from "@/lib/supabase/client";

const schema = z.object({
  name: z.string().min(2),
  rating: z.coerce.number().min(1).max(5),
  occasion: z.string().min(2),
  review: z.string().min(10)
});

type Values = z.infer<typeof schema>;

export function ReviewForm() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { rating: 5 }
  });

  async function onSubmit(values: Values) {
    const hasSupabase = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (hasSupabase) {
      const supabase = createClient();
      await supabase.from("reviews").insert({ ...values, status: "pending" });
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-lg border bg-card p-6 shadow-soft">
        <p className="text-xl font-black">Thank you for sharing your Frostory experience.</p>
        <p className="mt-2 text-muted-foreground">Your review is queued for admin approval.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 rounded-lg border bg-card p-5 shadow-soft">
      <div>
        <Label>Name</Label>
        <Input className="mt-2" {...register("name")} placeholder="Your name" />
      </div>
      <div>
        <Label>Rating</Label>
        <Select className="mt-2" {...register("rating")}>
          {[5, 4, 3, 2, 1].map((rating) => (
            <option key={rating} value={rating}>{rating}</option>
          ))}
        </Select>
      </div>
      <div>
        <Label>Occasion</Label>
        <Input className="mt-2" {...register("occasion")} placeholder="Birthday cake, brownies..." />
      </div>
      <div>
        <Label>Review</Label>
        <Textarea className="mt-2" {...register("review")} placeholder="What did you love?" />
      </div>
      <Button type="submit" disabled={formState.isSubmitting}>
        <Star className="h-5 w-5" /> Submit review
      </Button>
    </form>
  );
}
