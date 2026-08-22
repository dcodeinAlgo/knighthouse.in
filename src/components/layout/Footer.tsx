import Link from "next/link";
import { Emblem } from "@/components/ui/Emblem";
import { HeraldicDivider } from "@/components/ui/HeraldicDivider";
import { InstagramLink } from "@/components/ui/InstagramLink";
import { navLinks, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative border-t border-bronze/15 bg-charcoal pb-4 md:pb-0">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 sm:gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Emblem className="h-10 w-10" />
              <p className="font-display text-xl tracking-[0.28em]">KNIGHTHOUSE</p>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">{site.welcome}</p>
            <p className="mt-4 text-[0.68rem] tracking-[0.22em] uppercase text-gold">
              {site.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-display text-[0.68rem] tracking-[0.28em] uppercase text-gold">
              The House
            </p>
            <ul className="mt-5 space-y-3 text-sm text-parchment/80">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex min-h-11 items-center transition-colors hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-display text-[0.68rem] tracking-[0.28em] uppercase text-gold">
              Visit
            </p>
            <address className="mt-5 not-italic text-sm leading-relaxed text-parchment/80">
              {site.address.formatted}
            </address>
            <p className="mt-4 text-sm text-parchment/80">{site.hoursNote}</p>
            <a
              href={`tel:${site.phoneTel}`}
              className="mt-3 inline-flex min-h-11 items-center text-sm text-gold transition-colors hover:text-cream"
            >
              {site.phoneDisplay}
            </a>
            <div className="mt-2">
              <InstagramLink
                showHandle
                className="min-h-11 text-sm text-parchment/80 hover:text-gold"
              />
            </div>
          </div>
        </div>

        <HeraldicDivider className="my-10" />

        <div className="flex flex-col items-start justify-between gap-4 text-xs tracking-[0.16em] uppercase text-mist/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} KnightHouse, Jaipur</p>
          <p>C Scheme · Ashok Nagar</p>
        </div>
      </div>
    </footer>
  );
}
