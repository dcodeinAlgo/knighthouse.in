import { Button } from "@/components/ui/Button";
import { Emblem } from "@/components/ui/Emblem";
import { InstagramLink } from "@/components/ui/InstagramLink";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/data/site";

export function Speak() {
  return (
    <section className="relative overflow-hidden border-y border-bronze/15 bg-charcoal py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <Emblem className="mx-auto h-12 w-12" />
          <p className="mt-6 font-display text-[0.68rem] tracking-[0.38em] uppercase text-gold">
            Speak to the House
          </p>
          <h2 className="mt-4 font-display text-3xl text-cream sm:text-5xl">
            A table, a question, an evening.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-mist">
            Write to us on WhatsApp, or follow the House as the nights unfold.
          </p>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button href={site.whatsappUrl} external>
              WhatsApp Us
            </Button>
            <InstagramLink
              showHandle
              className="min-h-12 border border-parchment/25 px-7 text-[0.72rem] tracking-[0.22em] uppercase text-parchment hover:border-gold/70 hover:text-gold"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
