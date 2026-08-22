import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { cafe } from "@/data/images";
import { encodeSrc } from "@/lib/utils";

export function Atmosphere() {
  return (
    <section className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="font-display text-[0.68rem] tracking-[0.38em] uppercase text-gold">
            The Atmosphere
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.1] text-cream sm:text-5xl">
            Come for the crest. Stay for the light.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-12">
          <Reveal className="img-zoom relative aspect-[16/10] overflow-hidden md:col-span-8 md:aspect-auto md:min-h-[28rem]">
            <Image
              src={encodeSrc(cafe.greatHall)}
              alt="The main hall of KnightHouse with lanterns, a chandelier and leather seating"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 66vw, 100vw"
            />
          </Reveal>
          <Reveal delay={0.08} className="img-zoom relative aspect-[3/4] overflow-hidden md:col-span-4">
            <Image
              src={encodeSrc(cafe.giraffeNight)}
              alt="Black giraffe statue holding a crystal chandelier against the night sky"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
          </Reveal>
          <Reveal className="img-zoom relative aspect-[4/5] overflow-hidden md:col-span-5">
            <Image
              src={encodeSrc(cafe.loungeLanterns)}
              alt="Leather lounge with gothic lanterns and framed knight artwork"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col justify-end border border-bronze/20 p-8 md:col-span-7 md:p-12">
            <p className="font-display text-3xl leading-snug text-cream sm:text-4xl">
              Rooftop seating. Outdoor tables. Live music. A house that fills as the evening
              deepens.
            </p>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-mist">
              Peak hours gather after dark. The terrace looks over C Scheme. Inside, the lanterns
              keep the rooms close and warm.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
