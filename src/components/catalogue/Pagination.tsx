"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Catalogue pagination"
      className="mt-12 flex items-center justify-center gap-2 border-t border-border pt-8"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label="Previous page"
        className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-border-strong bg-bg text-ink transition-colors duration-150 hover:border-ink disabled:cursor-not-allowed disabled:border-border disabled:text-ink-subtle"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>

      {pages.map((page) => {
        const isCurrent = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={isCurrent ? "page" : undefined}
            className={`inline-flex h-9 min-w-9 items-center justify-center rounded-[4px] border px-2.5 text-[13px] font-medium tabular-nums transition-colors duration-150 ${
              isCurrent
                ? "border-ink bg-ink text-white"
                : "border-border-strong bg-bg text-ink hover:border-ink"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label="Next page"
        className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-border-strong bg-bg text-ink transition-colors duration-150 hover:border-ink disabled:cursor-not-allowed disabled:border-border disabled:text-ink-subtle"
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
