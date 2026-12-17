"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

interface MobileFilterSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onClearAll: () => void;
  resultCount: number;
  children: ReactNode;
}

export function MobileFilterSheet({
  isOpen,
  onClose,
  onClearAll,
  resultCount,
  children,
}: MobileFilterSheetProps) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end bg-dark/45 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Filter sneakers"
      onClick={onClose}
    >
      <div
        className="ck-bottom-sheet flex max-h-[82dvh] w-full flex-col bg-white shadow-[0_-16px_48px_rgba(10,10,10,0.16)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <span className="text-[15px] font-semibold text-ink">
            Filter Sneakers
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F5] text-ink hover:bg-[#EAEAEA]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-3">{children}</div>

        <div className="flex items-center gap-3 bg-white px-5 py-4">
          <button
            type="button"
            onClick={onClearAll}
            className="h-11 flex-1 rounded-full bg-[#F5F5F5] text-[13px] font-semibold text-ink hover:bg-[#EAEAEA]"
          >
            Clear All
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-11 flex-1 rounded-[5px] bg-dark text-[13px] font-semibold text-white hover:bg-accent-hover"
          >
            Show {resultCount} {resultCount === 1 ? "Pair" : "Pairs"}
          </button>
        </div>
      </div>
    </div>
  );
}
