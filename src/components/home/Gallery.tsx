"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/gallery/Lightbox";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gallery } from "@/data/images";
import { encodeSrc } from "@/lib/utils";

const spanClass = {
  wide: "md:col-span-2 md:aspect-[16/9]",
  tall: "md:row-span-2 md:aspect-auto md:min-h-[36rem]",
  square: "md:col-span-1",
} as const;

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="bg-charcoal py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            roman="VI"
            eyebrow="The Gallery"
            title="Look through the House."
            lede="Armour, terrace, kitchen and bar — the rooms as they stand."
          />
        </Reveal>

        <div className="mt-14 grid auto-rows-fr gap-3 md:grid-cols-3">
          {gallery.map((item, itemIndex) => (
            <Reveal key={item.src} delay={(itemIndex % 3) * 0.05}>
              <button
                type="button"
                onClick={() => setIndex(itemIndex)}
                className={`img-zoom group relative block aspect-[4/5] min-h-44 w-full overflow-hidden text-left ${spanClass[item.span]}`}
              >
                <Image
                  src={encodeSrc(item.src)}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 33vw, 100vw"
                  quality={75}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-4 left-4 font-display text-sm tracking-[0.12em] text-cream">
                  {item.caption}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        items={gallery}
        index={index}
        onClose={() => setIndex(null)}
        onPrev={() =>
          setIndex((current) =>
            current === null ? current : (current + gallery.length - 1) % gallery.length,
          )
        }
        onNext={() =>
          setIndex((current) => (current === null ? current : (current + 1) % gallery.length))
        }
      />
    </section>
  );
}
