"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Emblem } from "@/components/ui/Emblem";
import { InstagramLink } from "@/components/ui/InstagramLink";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-500",
        scrolled || open ? "nav-scrolled" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[4.5rem] sm:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-2 text-cream sm:gap-3" onClick={() => setOpen(false)}>
          <Emblem className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
          <span className="truncate font-display text-[0.82rem] tracking-[0.16em] sm:text-[0.95rem] sm:tracking-[0.28em]">
            KNIGHTHOUSE
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[0.68rem] tracking-[0.22em] uppercase text-parchment/80 transition-colors duration-300 hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <InstagramLink className="h-10 w-10 border border-bronze/40 hover:border-gold hover:bg-bronze/15" />
          <Link
            href="/#visit"
            className="btn-shine inline-flex min-h-10 items-center border border-bronze/60 px-5 text-[0.62rem] tracking-[0.2em] uppercase text-gold transition-colors duration-300 hover:bg-bronze/15"
          >
            Enter the House
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <InstagramLink className="h-11 w-11" />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-cream"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="relative block h-3.5 w-6">
              <span
                className={cn(
                  "absolute left-0 h-px w-full bg-current transition-transform duration-300",
                  open ? "top-1.5 rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-1.5 h-px w-full bg-current transition-opacity duration-300",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-px w-full bg-current transition-transform duration-300",
                  open ? "top-1.5 -rotate-45" : "top-3",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="max-h-[calc(100svh-4rem-env(safe-area-inset-top))] overflow-y-auto border-t border-bronze/15 bg-ink/95 px-5 py-6 pb-24 backdrop-blur-xl lg:hidden"
      >
        <nav className="flex flex-col gap-1" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-bronze/10 py-4 font-display text-2xl tracking-[0.12em] text-cream"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#visit"
            onClick={() => setOpen(false)}
            className="mt-6 inline-flex min-h-12 items-center justify-center border border-bronze/70 text-[0.72rem] tracking-[0.22em] uppercase text-gold"
          >
            Enter the House
          </Link>
          <InstagramLink
            showHandle
            className="mt-3 min-h-12 border border-bronze/30 text-[0.72rem] tracking-[0.22em] uppercase text-parchment hover:text-gold"
          />
          <p className="mt-6 text-xs tracking-[0.18em] uppercase text-mist/70">{site.city}</p>
        </nav>
      </div>
    </header>
  );
}
