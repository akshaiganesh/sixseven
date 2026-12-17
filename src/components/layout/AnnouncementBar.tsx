"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

const MESSAGES = [
  "Personal UK sizing confirmed directly via WhatsApp",
  "Development demo preview — clean studio slots & sample INR prices",
  "Combine multiple pairs and UK sizes into one WhatsApp enquiry",
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  function prev() {
    setIndex((i) => (i - 1 + MESSAGES.length) % MESSAGES.length);
  }

  function next() {
    setIndex((i) => (i + 1) % MESSAGES.length);
  }

  return (
    <div className="bg-dark text-white">
      <Container>
        <div className="flex h-8 items-center justify-between gap-3 text-[11px] font-medium tracking-[0.02em]">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous store notice"
            className="inline-flex h-6 w-6 items-center justify-center text-white/70 transition-colors hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <p className="truncate text-center text-white/95">
            {MESSAGES[index]}
          </p>

          <button
            type="button"
            onClick={next}
            aria-label="Next store notice"
            className="inline-flex h-6 w-6 items-center justify-center text-white/70 transition-colors hover:text-white"
          >
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </div>
  );
}
