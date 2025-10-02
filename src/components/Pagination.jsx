import React from "react";
export default function Pagination({ page, totalPages, setPage }) {
  const prev = () => setPage((p) => Math.max(1, p - 1));
  const next = () => setPage((p) => Math.min(totalPages, p + 1));
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={prev}
        disabled={page === 1}
        className="px-3 py-1 rounded-md bg-gray-100 dark:bg-slate-700 disabled:opacity-50 focus-ring"
      >
        Prev
      </button>
      <div className="text-sm">
        Page <strong>{page}</strong> of {totalPages}
      </div>
      <button
        onClick={next}
        disabled={page === totalPages}
        className="px-3 py-1 rounded-md bg-gray-100 dark:bg-slate-700 disabled:opacity-50 focus-ring"
      >
        Next
      </button>
    </div>
  );
}
