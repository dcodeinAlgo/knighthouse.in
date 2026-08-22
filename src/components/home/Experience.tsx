import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cafe } from "@/data/images";
import { encodeSrc } from "@/lib/utils";

const chapters = [
  {
    title: "The Armour",
    copy: "A knight on horseback stands at the threshold. Plate, leather and steel catch the chandelier — the House announces itself before a word is spoken.",
    image: cafe.knightStatue,
    alt: "Life-sized knight on horseback beneath a chandelier, between glowing KnightHouse crests",
  },
  {
    title: "The Tavern",
    copy: "Lanterns, leather and low light. The hall is built for long evenings, not hurried ones.",
    image: cafe.greatHall,
    alt: "Long lounge with leather sofas, glowing tables and hanging lanterns",
  },
  {
    title: "The Terrace",
    copy: "A glass vault, a giraffe chandelier and the Jaipur skyline. Rooftop seating for when the night opens up.",
    image: cafe.rooftopDusk,
    alt: "Rooftop terrace at dusk with woven chairs and the city beyond",
  },
  {
    title: "The Fellowship",
    copy: "Live music, a late close, and tables meant for company. The House is a gathering place as much as a kitchen.",
    image: cafe.guestTankard,
    alt: "A guest laughing at a table with a wooden tankard and the KnightHouse crest on a chair",
  },
] as const;

export function Experience() {
  return (
    <section id="experience" className="bg-charcoal py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            roman="II"
            eyebrow="The Experience"
            title="What makes the House different."
            lede="Not a costume. A room built around armour, tavern light, a rooftop and a table you stay at."
          />
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {chapters.map((chapter, index) => (
            <Reveal key={chapter.title} delay={index * 0.08}>
              <article className="group relative isolate min-h-[22rem] overflow-hidden sm:min-h-[28rem]">
                <div className="img-zoom absolute inset-0">
                  <Image
                    src={encodeSrc(chapter.image)}
                    alt={chapter.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/15" />
                <div className="relative flex h-full min-h-[22rem] flex-col justify-end p-6 sm:min-h-[28rem] sm:p-9">
                  <p className="font-display text-[0.68rem] tracking-[0.3em] uppercase text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-display text-3xl tracking-[0.08em] text-cream">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-parchment/80">
                    {chapter.copy}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
