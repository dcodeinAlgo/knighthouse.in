import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type InstagramLinkProps = {
  className?: string;
  label?: string;
  showHandle?: boolean;
};

export function InstagramLink({
  className,
  label,
  showHandle = false,
}: InstagramLinkProps) {
  return (
    <a
      href={site.instagram}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 text-gold transition-colors duration-300 hover:text-cream",
        className,
      )}
      aria-label={label ?? `KnightHouse on Instagram, ${site.instagramHandle}`}
    >
      <InstagramIcon className="h-4 w-4 shrink-0" />
      {showHandle ? <span>{site.instagramHandle}</span> : null}
    </a>
  );
}
