import type { Metadata } from "next";
import { LoginForm } from "@/app/login/login-form";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false }
};

export default function LoginPage() {
  return (
    <section className="section">
      <div className="container-page max-w-md">
        <h1 className="mb-6 text-3xl font-black">Admin login</h1>
        <LoginForm />
      </div>
    </section>
  );
}
