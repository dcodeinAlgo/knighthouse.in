import Image from "next/image";
import { cafe } from "@/data/images";
import { encodeSrc } from "@/lib/utils";

export function TheArmour() {
  return (
    <section className="relative isolate min-h-[80svh] overflow-hidden bg-ink sm:min-h-[88vh]">
      <Image
        src={encodeSrc(cafe.knightStatue)}
        alt="The KnightHouse crest glowing beside a knight on horseback in the entrance hall"
        fill
        className="object-cover object-center"
        sizes="100vw"
        quality={80}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20 sm:bg-gradient-to-r sm:from-ink sm:via-ink/55 sm:to-ink/25" />
      <div className="vignette pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto flex min-h-[80svh] max-w-7xl items-end px-5 py-20 sm:min-h-[88vh] sm:items-center sm:px-8 sm:py-24">
        <div className="max-w-xl">
          <p className="font-display text-[0.68rem] tracking-[0.28em] uppercase text-gold sm:tracking-[0.38em]">
            III — The Armour
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-[0.04em] text-cream sm:mt-5 sm:text-5xl lg:text-6xl">
            Step into a place built around the spirit of the knight.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-parchment/80 sm:mt-6">
            The crest reads brewery, cocktails, cuisine. The statue reads something older. Together
            they are the House — not a set dressing, the first thing you meet.
          </p>
        </div>
      </div>
    </section>
  );
}
