import Link from "next/link";
import { Menu } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

const nav = [
  ["About", "/about"],
  ["Gallery", "/gallery"],
  ["Stories", "/stories"],
  ["Reviews", "/reviews"],
  ["Blog", "/blog"],
  ["Contact", "/contact"]
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/92 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between px-4">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map(([label, href]) => (
            <Button key={href} asChild variant="ghost" size="sm">
              <Link href={href}>{label}</Link>
            </Button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/order">Order</Link>
          </Button>
          <Button asChild variant="ghost" size="icon" className="md:hidden" aria-label="Open navigation">
            <Link href="/contact">
              <Menu className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
