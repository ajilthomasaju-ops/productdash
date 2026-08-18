import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const Pagination = ({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  // Generate page numbers
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div
      id="pagination-control"
      className="flex flex-col sm:flex-row items-center justify-between gap-3 py-3 px-4 bg-white border border-slate-200 rounded-xl text-xs text-slate-500 shadow-xs"
    >
      <div className="flex items-center gap-1.5 font-medium">
        <span>Showing</span>
        <span className="font-bold text-slate-800">{startItem}-{endItem}</span>
        <span>of</span>
        <span className="font-bold text-slate-800">{totalItems}</span>
        <span>products</span>
      </div>

      <div className="flex items-center gap-1">
        <button
          id="pagination-prev-btn"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-2xs"
          title="Previous Page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {pages.map((p) => (
          <button
            key={p}
            id={`pagination-page-${p}-btn`}
            onClick={() => onPageChange(p)}
            className={`w-8 h-8 rounded-lg font-bold text-xs transition-all ${
              currentPage === p
                ? "bg-indigo-600 text-white shadow-xs"
                : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            {p}
          </button>
        ))}

        <button
          id="pagination-next-btn"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-2xs"
          title="Next Page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
