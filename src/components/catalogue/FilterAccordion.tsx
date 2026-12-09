"use client";

import { useState, type ReactNode } from "react";
import { Minus, Plus } from "lucide-react";

interface FilterAccordionProps {
  title: string;
  activeCount?: number;
  defaultOpen?: boolean;
  children: ReactNode;
}

export function FilterAccordion({
  title,
  activeCount = 0,
  defaultOpen = true,
  children,
}: FilterAccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-border py-4">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between text-left text-[13px] font-semibold text-ink transition-colors duration-150 hover:text-ink-muted"
      >
        <span className="flex items-center gap-2">
          <span>{title}</span>
          {activeCount > 0 && (
            <span className="text-[12px] font-normal text-ink-subtle tabular-nums">
              {activeCount}
            </span>
          )}
        </span>
        {isOpen ? (
          <Minus className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
        ) : (
          <Plus className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
        )}
      </button>

      {isOpen && <div className="mt-3">{children}</div>}
    </div>
  );
}
