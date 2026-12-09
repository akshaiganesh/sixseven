"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

interface AccordionSection {
  title: string;
  content: string;
  defaultOpen?: boolean;
}

interface DetailAccordionProps {
  sections: AccordionSection[];
}

export function DetailAccordion({ sections }: DetailAccordionProps) {
  const [openTitles, setOpenTitles] = useState<string[]>(() =>
    sections.filter((s) => s.defaultOpen).map((s) => s.title),
  );

  function toggle(title: string) {
    setOpenTitles((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title],
    );
  }

  return (
    <div className="mt-8 border-t border-border">
      {sections.map((section) => {
        const isOpen = openTitles.includes(section.title);
        return (
          <div key={section.title} className="border-b border-border py-4">
            <button
              type="button"
              onClick={() => toggle(section.title)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between text-left text-[14px] font-semibold text-ink"
            >
              <span>{section.title}</span>
              {isOpen ? (
                <Minus className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              ) : (
                <Plus className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              )}
            </button>
            {isOpen && (
              <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">
                {section.content}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
