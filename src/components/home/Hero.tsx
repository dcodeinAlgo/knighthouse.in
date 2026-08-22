"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Emblem } from "@/components/ui/Emblem";
import { cafe } from "@/data/images";
import { site } from "@/data/site";
import { encodeSrc } from "@/lib/utils";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden">
      <Image
        src={encodeSrc(cafe.knightStatue)}
        alt="A life-sized knight on horseback beneath a chandelier, flanked by glowing KnightHouse crests"
        fill
        priority
        quality={80}
        className="object-cover object-[center_20%] sm:object-[center_30%]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/45 to-ink" />
      <div className="vignette pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-28 pt-28 sm:px-8 sm:pt-32 lg:justify-center lg:pb-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-5 flex items-center gap-3 sm:mb-7 sm:gap-4">
            <Emblem className="h-9 w-9 shrink-0 sm:h-11 sm:w-11" />
            <span className="text-[0.62rem] tracking-[0.16em] uppercase text-gold sm:text-[0.68rem] sm:tracking-[0.36em]">
              {site.tagline}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.35rem,11vw,5.5rem)] leading-[0.92] tracking-[0.04em] text-cream sm:tracking-[0.06em]">
            KNIGHTHOUSE
          </h1>
          <p className="mt-4 font-display text-lg tracking-[0.12em] text-gold sm:mt-5 sm:text-2xl sm:tracking-[0.18em]">
            {site.statement}
          </p>
          <div className="bronze-line my-6 max-w-xs sm:my-7" />
          <p className="max-w-xl text-base leading-relaxed text-parchment/85 sm:text-lg">
            Food. Drink. Armour. Experience. A café in C Scheme, Jaipur, where the evening feels
            like stepping into another age.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
            <Button href="#the-house">Explore the House</Button>
            <Button href="/menu" variant="ghost">
              View Menu
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
