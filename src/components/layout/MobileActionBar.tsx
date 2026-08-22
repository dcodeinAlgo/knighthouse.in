import { site } from "@/data/site";

export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-bronze/20 bg-ink/94 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href="/menu"
          className="inline-flex min-h-11 items-center justify-center border border-bronze/30 text-[0.62rem] tracking-[0.16em] uppercase text-parchment"
        >
          Menu
        </a>
        <a
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center border border-bronze/70 bg-bronze/15 text-[0.62rem] tracking-[0.16em] uppercase text-gold"
        >
          WhatsApp
        </a>
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center border border-bronze/30 text-[0.62rem] tracking-[0.16em] uppercase text-parchment"
        >
          Directions
        </a>
      </div>
    </nav>
  );
}
