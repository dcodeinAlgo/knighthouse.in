import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cafe } from "@/data/images";
import { encodeSrc } from "@/lib/utils";

const pours = [
  { name: "Knight's Special LIITs", detail: "Cyclone · Knightangle · Classic · Southern Sipper" },
  { name: "Classic Cocktails", detail: "From Old Fashioned to Mojito — ₹545" },
  { name: "The Cellar", detail: "Beer, wine, sparkling and champagne" },
  { name: "Without the spirit", detail: "Mocktails, shakes and the energy zone" },
] as const;

export function Drinks() {
  return (
    <section className="overflow-hidden bg-charcoal py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            roman="V"
            eyebrow="Raise Your Goblet"
            title="Brewing, mixology, and a long bar wall of light."
            lede="The drink list is the House's other language — Knight's Special LIITs, classic cocktails, a beer wall, and glasses that arrive in smoke."
          />
          <ul className="mt-10 space-y-5">
            {pours.map((pour) => (
              <li key={pour.name} className="border-l border-bronze/40 pl-5">
                <p className="font-display text-lg text-cream">{pour.name}</p>
                <p className="mt-1 text-sm text-mist">{pour.detail}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/menu#drinks">The Drink Menu</Button>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="grid gap-4 lg:col-span-7 sm:grid-cols-2">
          <div className="img-zoom relative aspect-[3/4] overflow-hidden">
            <Image
              src={encodeSrc(cafe.cocktailTray)}
              alt="A KnightHouse server presenting four cocktails on a black tray"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 30vw, 50vw"
            />
          </div>
          <div className="img-zoom relative aspect-[3/4] overflow-hidden sm:mt-12">
            <Image
              src={encodeSrc(cafe.brandedCocktail)}
              alt="Amber cocktail in a crystal glass above a KnightHouse coaster and leather chair"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 30vw, 50vw"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
