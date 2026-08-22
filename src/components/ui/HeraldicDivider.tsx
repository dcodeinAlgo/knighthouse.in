import { cn } from "@/lib/utils";

type HeraldicDividerProps = {
  className?: string;
  tone?: "gold" | "bronze" | "ink";
};

export function HeraldicDivider({ className, tone = "gold" }: HeraldicDividerProps) {
  const color =
    tone === "ink" ? "text-walnut/70" : tone === "bronze" ? "text-bronze" : "text-gold/80";

  return (
    <div className={cn("flex items-center gap-4", color, className)} aria-hidden="true">
      <span className="h-px flex-1 bg-current/40" />
      <svg viewBox="0 0 24 12" className="h-3 w-6" fill="none">
        <path
          d="M1 6h7l4-4 4 4h7"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M12 6v5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
      <span className="h-px flex-1 bg-current/40" />
    </div>
  );
}
