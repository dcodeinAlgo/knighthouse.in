import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cafe } from "@/data/images";
import { houseSpecials } from "@/data/menu";
import { encodeSrc, formatPrice } from "@/lib/utils";

export function TheFeast() {
  return (
    <section id="the-feast" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <Reveal className="grid gap-4 lg:col-span-7">
            <div className="img-zoom relative aspect-[4/5] overflow-hidden sm:aspect-[16/11]">
              <Image
                src={encodeSrc(cafe.pizza)}
                alt="Vegetable pizza on a rustic wooden board, with broccoli, peppers and melted cheese"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 60vw, 100vw"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="img-zoom relative aspect-[4/5] overflow-hidden">
                <Image
                  src={encodeSrc(cafe.mezze)}
                  alt="Mediterranean mezze platter with hummus, tabbouleh and cigar rolls"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 30vw, 50vw"
                />
              </div>
              <div className="img-zoom relative aspect-[4/5] overflow-hidden">
                <Image
                  src={encodeSrc(cafe.pastries)}
                  alt="Crescent pastries with herb oil and creamy garlic dip"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 30vw, 50vw"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <SectionHeading
              roman="IV"
              eyebrow="The Feast"
              title="A kitchen that holds its own beside the armour."
              lede="Indian tandoor, European and Pan-Asian plates, pizzas, pides, and a premium selection — from Kadaknath to tiger prawns."
            />
            <div className="mt-8">
              <Button href="/menu">Open the Menu</Button>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <p className="font-display text-[0.68rem] tracking-[0.32em] uppercase text-gold">
            The House Specials
          </p>
          <div className="mt-8 divide-y divide-bronze/15 border-y border-bronze/15">
            {houseSpecials.map((item) => (
              <article
                key={item.name}
                className="grid gap-3 py-7 sm:grid-cols-[1fr_auto] sm:items-baseline"
              >
                <div>
                  <h3 className="font-display text-xl tracking-[0.06em] text-cream">{item.name}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist">
                    {item.description}
                  </p>
                </div>
                <p className="text-sm tracking-[0.08em] text-gold">{formatPrice(item.price)}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
