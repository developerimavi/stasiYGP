import { Megaphone } from "lucide-react";

export function PriorityBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 bg-red-700 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[.14em] text-white">
      <Megaphone size={13} />
      Penting
    </span>
  );
}
