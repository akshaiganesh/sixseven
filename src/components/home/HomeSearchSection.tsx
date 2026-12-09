"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/Container";

const POPULAR_SEARCHES = [
  { label: "Nike Ja 3", query: "Ja 3" },
  { label: "Jordan 4", query: "Jordan 4" },
  { label: "New Balance 9060", query: "9060" },
  { label: "ASICS Gel-Kayano 14", query: "Kayano" },
  { label: "Adidas Samba", query: "Samba" },
];

export function HomeSearchSection() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/sneakers?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/sneakers");
    }
  }

  return (
    <section
      aria-label="Search sneakers"
      className="border-b border-border bg-bg py-8 md:py-10"
    >
      <Container>
        <div className="mx-auto max-w-2xl">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <label htmlFor="home-sneaker-search" className="sr-only">
              Search sneakers by name, brand, or colourway
            </label>
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
                aria-hidden="true"
              />
              <input
                id="home-sneaker-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sneakers by name, brand, or colourway"
                className="h-11 w-full rounded-[4px] border border-border-strong bg-bg pl-10 pr-4 text-[14px] text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="h-11 rounded-[6px] bg-ink px-5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-ink/90"
            >
              Search
            </button>
          </form>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px]">
            <span className="text-ink-subtle">Popular:</span>
            {POPULAR_SEARCHES.map((item) => (
              <Link
                key={item.query}
                href={`/sneakers?q=${encodeURIComponent(item.query)}`}
                className="rounded-[4px] border border-border bg-surface-subtle px-2.5 py-1 font-medium text-ink-muted transition-colors duration-150 hover:border-ink hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
