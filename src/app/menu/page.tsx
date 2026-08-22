import type { Metadata } from "next";
import Image from "next/image";
import { MenuList } from "@/components/menu/MenuList";
import { cafe } from "@/data/images";
import { drinkCategories, foodCategories } from "@/data/menu";
import { site } from "@/data/site";
import { encodeSrc } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The KnightHouse food and drink menu — soups, tandoor, pizzas, pides, Knight's Special LIITs, cocktails and more. C Scheme, Jaipur.",
  alternates: { canonical: `${site.url}/menu` },
};

const foodNav = foodCategories.map((category) => ({
  href: `#${category.id}`,
  label: category.title,
}));

const drinkNav = drinkCategories.map((category) => ({
  href: `#${category.id}`,
  label: category.title,
}));

export default function MenuPage() {
  return (
    <main id="main" className="bg-ink pb-24 pt-24">
      <header className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={encodeSrc(cafe.cocktailTray)}
            alt="A KnightHouse server presenting cocktails against the glowing bar"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-ink/70" />
        </div>
        <div className="relative mx-auto max-w-4xl px-5 py-20 text-center sm:px-8">
          <p className="font-display text-[0.68rem] tracking-[0.38em] uppercase text-gold">
            The Board
          </p>
          <h1 className="mt-4 font-display text-4xl tracking-[0.08em] text-cream sm:text-7xl">
            The Menu
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-parchment/80">
            {site.welcome}
          </p>
        </div>
      </header>

      <div className="parchment mx-auto mt-0 max-w-5xl border border-walnut/15 px-5 py-14 sm:px-10 lg:px-16">
        <div className="mb-8 flex flex-wrap items-center justify-center gap-5 text-xs tracking-[0.16em] uppercase text-bark/70">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-2 w-2 rotate-45 bg-forest" /> Veg
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-2 w-2 rotate-45 bg-ember" /> Non veg
          </span>
        </div>

        <nav
          aria-label="Food categories"
          className="chip-scroll -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mb-12 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
        >
          {foodNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 shrink-0 items-center border border-walnut/20 px-3 text-[0.62rem] tracking-[0.14em] uppercase text-walnut hover:border-bronze hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <MenuList categories={foodCategories} />

        <div id="drinks" className="scroll-mt-28 py-16 text-center">
          <p className="font-display text-[0.68rem] tracking-[0.32em] uppercase text-bark">
            Raise Your Goblet
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-[0.08em] text-ink sm:text-5xl">
            The Drink Menu
          </h2>
        </div>

        <nav
          aria-label="Drink categories"
          className="chip-scroll -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mb-12 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
        >
          {drinkNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 shrink-0 items-center border border-walnut/20 px-3 text-[0.62rem] tracking-[0.14em] uppercase text-walnut hover:border-bronze hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <MenuList categories={drinkCategories} />

        <p className="mt-16 text-center text-xs leading-relaxed text-walnut/60">
          {site.dietaryNote}
          <br />
          {site.serviceCharge}
        </p>
      </div>
    </main>
  );
}
