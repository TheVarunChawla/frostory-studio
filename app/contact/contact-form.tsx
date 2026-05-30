"use client";

import { Send } from "lucide-react";
import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form-fields";
import { createClient } from "@/lib/supabase/client";

export function ContactForm() {
  const [done, setDone] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      message: String(formData.get("message") ?? "")
    };
    const hasSupabase = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (hasSupabase) await createClient().from("contacts").insert(payload);
    setDone(true);
  }

  if (done) return <p className="rounded-lg border bg-card p-5 font-bold shadow-soft">Thanks. Frostory will get back to you soon.</p>;

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-lg border bg-card p-5 shadow-soft">
      <div>
        <Label>Name</Label>
        <Input name="name" className="mt-2" required />
      </div>
      <div>
        <Label>Email</Label>
        <Input name="email" type="email" className="mt-2" />
      </div>
      <div>
        <Label>Phone</Label>
        <Input name="phone" className="mt-2" required />
      </div>
      <div>
        <Label>Message</Label>
        <Textarea name="message" className="mt-2" required />
      </div>
      <Button type="submit">
        <Send className="h-5 w-5" /> Send enquiry
      </Button>
    </form>
  );
}
