import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ current, total, onChange }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <button
        disabled={current === 1}
        onClick={() => onChange(current - 1)}
        className="flex items-center gap-1 px-3 py-2
                   border rounded-md text-slate-700
                   disabled:opacity-40 hover:bg-slate-100"
      >
        <ChevronLeft size={18} />
        <span className="hidden sm:inline">Prev</span>
      </button>

      <span className="text-sm font-medium text-slate-700">
        {current} / {total}
      </span>

      <button
        disabled={current === total}
        onClick={() => onChange(current + 1)}
        className="flex items-center gap-1 px-3 py-2
                   border rounded-md text-slate-700
                   disabled:opacity-40 hover:bg-slate-100"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight size={18} />
      </button>
    </div>
  );
}
