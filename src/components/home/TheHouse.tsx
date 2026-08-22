import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cafe } from "@/data/images";
import { site } from "@/data/site";
import { encodeSrc } from "@/lib/utils";

export function TheHouse() {
  return (
    <section id="the-house" className="relative bg-ink py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <SectionHeading
            roman="I"
            eyebrow="The House"
            title="A café where every visit feels like stepping into another age."
            lede={site.welcome}
          />
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-mist">
            {site.bio} KnightHouse sits at Polo Inn Suites on Bhagwan Das Road, Panch Batti — a
            brewery, a cocktail bar and a kitchen gathered under one crest.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-6">
          <div className="img-zoom relative aspect-[4/5] overflow-hidden">
            <Image
              src={encodeSrc(cafe.loungeLanterns)}
              alt="The KnightHouse lounge, with gothic lanterns, leather sofas and knight artwork"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <p className="absolute bottom-5 left-5 font-display text-[0.7rem] tracking-[0.28em] uppercase text-gold">
              {site.overlay}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
