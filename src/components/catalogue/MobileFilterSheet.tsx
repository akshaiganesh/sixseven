"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import type { ReactNode } from "react";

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
      className="fixed inset-0 z-50 flex items-end bg-black/45 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Filter sneakers"
      onClick={onClose}
    >
      <div
        className="flex max-h-[85vh] w-full flex-col rounded-t-[8px] border-t border-border bg-bg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
          <span className="text-[14px] font-semibold text-ink">
            Filter Sneakers
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] text-ink hover:bg-surface-subtle"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-2">{children}</div>

        <div className="flex items-center gap-3 border-t border-border bg-bg px-4 py-3">
          <button
            type="button"
            onClick={onClearAll}
            className="h-11 flex-1 rounded-[6px] border border-border-strong bg-bg text-[13px] font-semibold text-ink hover:border-ink"
          >
            Clear All
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-11 flex-1 rounded-[6px] bg-ink text-[13px] font-semibold text-white hover:bg-ink/90"
          >
            Show {resultCount} Pairs
          </button>
        </div>
      </div>
    </div>
  );
}
