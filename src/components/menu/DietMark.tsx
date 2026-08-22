import type { Diet } from "@/data/menu";
import { cn } from "@/lib/utils";

type DietMarkProps = {
  diet?: Diet;
};

export function DietMark({ diet }: DietMarkProps) {
  if (!diet) {
    return null;
  }

  if (diet === "both") {
    return (
      <span className="inline-flex items-center gap-1" aria-label="Vegetarian and non-vegetarian options">
        <span className="inline-block h-2 w-2 rotate-45 bg-forest" />
        <span className="inline-block h-2 w-2 rotate-45 bg-ember" />
      </span>
    );
  }

  return (
    <span
      className={cn("inline-block h-2 w-2 rotate-45", diet === "veg" ? "bg-forest" : "bg-ember")}
      aria-label={diet === "veg" ? "Vegetarian" : "Non-vegetarian"}
    />
  );
}
