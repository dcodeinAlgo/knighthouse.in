import { HeraldicDivider } from "@/components/ui/HeraldicDivider";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  roman: string;
  eyebrow: string;
  title: string;
  lede?: string;
  align?: "left" | "center";
  tone?: "dark" | "parchment";
  className?: string;
};

export function SectionHeading({
  roman,
  eyebrow,
  title,
  lede,
  align = "left",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "mb-4 font-display text-[0.68rem] tracking-[0.38em] uppercase",
          tone === "dark" ? "text-gold" : "text-bark",
        )}
      >
        {roman} — {eyebrow}
      </p>
      <h2
        className={cn(
          "font-display text-3xl leading-[1.12] tracking-[0.04em] sm:text-5xl lg:text-6xl",
          tone === "dark" ? "text-cream" : "text-ink",
        )}
      >
        {title}
      </h2>
      <HeraldicDivider
        className={cn("mt-6 max-w-xs", align === "center" && "mx-auto")}
        tone={tone === "dark" ? "gold" : "ink"}
      />
      {lede ? (
        <p
          className={cn(
            "mt-6 text-base leading-relaxed sm:text-lg",
            tone === "dark" ? "text-mist" : "text-walnut/80",
            align === "center" && "mx-auto",
          )}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}
