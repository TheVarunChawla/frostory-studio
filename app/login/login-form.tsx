"use client";

import { Chrome, LogIn } from "lucide-react";
import type React from "react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form-fields";
import { createClient } from "@/lib/supabase/client";

export function LoginForm() {
  async function emailLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const supabase = createClient();
    await supabase.auth.signInWithPassword({
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? "")
    });
    window.location.href = "/admin";
  }

  async function googleLogin() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/admin` }
    });
  }

  return (
    <div className="rounded-lg border bg-card p-5 shadow-soft">
      <form onSubmit={emailLogin} className="grid gap-4">
        <div>
          <Label>Email</Label>
          <Input name="email" type="email" className="mt-2" required />
        </div>
        <div>
          <Label>Password</Label>
          <Input name="password" type="password" className="mt-2" required />
        </div>
        <Button type="submit">
          <LogIn className="h-5 w-5" /> Login
        </Button>
      </form>
      <Button type="button" variant="outline" className="mt-3 w-full" onClick={googleLogin}>
        <Chrome className="h-5 w-5" /> Continue with Google
      </Button>
    </div>
  );
}
