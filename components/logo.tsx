import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Frostory Studio home">
      <svg width="42" height="42" viewBox="0 0 42 42" role="img" aria-label="Frostory Studio logo">
        <rect width="42" height="42" rx="10" fill="hsl(var(--secondary))" />
        <path
          d="M11 25c5-9 15-14 22-7-5-1-8 1-10 5-3 6-9 7-12 2Z"
          fill="hsl(var(--primary))"
        />
        <path
          d="M14 26c2 4 8 5 12 2 2-2 4-3 6-2-2 5-8 8-14 6-4-1-6-3-4-6Z"
          fill="hsl(var(--accent))"
        />
        <path d="M13 13h13c3 0 5 2 5 5v1" fill="none" stroke="hsl(var(--foreground))" strokeWidth="2" />
      </svg>
      <span className="leading-tight">
        <span className="block text-base font-black">Frostory</span>
        <span className="block text-xs font-semibold text-muted-foreground">Studio</span>
      </span>
    </Link>
  );
}
