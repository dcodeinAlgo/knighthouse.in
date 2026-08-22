"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { GalleryItem } from "@/data/images";
import { encodeSrc } from "@/lib/utils";

type LightboxProps = {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

type LightboxKey = "Escape" | "ArrowLeft" | "ArrowRight";

function isLightboxKey(key: string): key is LightboxKey {
  return key === "Escape" || key === "ArrowLeft" || key === "ArrowRight";
}

export function Lightbox({ items, index, onClose, onPrev, onNext }: LightboxProps) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const item = index === null ? null : items[index];

  const onKey = useCallback(
    (event: KeyboardEvent) => {
      if (!isLightboxKey(event.key)) {
        return;
      }

      switch (event.key) {
        case "Escape":
          onClose();
          break;
        case "ArrowLeft":
          onPrev();
          break;
        case "ArrowRight":
          onNext();
          break;
        default: {
          const _exhaustive: never = event.key;
          return _exhaustive;
        }
      }
    },
    [onClose, onPrev, onNext],
  );

  const isOpen = index !== null;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    lastFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus();
    };
  }, [isOpen, onKey]);

  return (
    <AnimatePresence>
      {item && index !== null ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${item.caption}. ${item.alt}`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/94 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur-sm"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          onClick={onClose}
          onTouchStart={(event) => {
            touchStartX.current = event.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const start = touchStartX.current;
            const end = event.changedTouches[0]?.clientX;
            touchStartX.current = null;
            if (start === null || end === undefined) {
              return;
            }
            const delta = end - start;
            if (delta > 56) {
              onPrev();
            } else if (delta < -56) {
              onNext();
            }
          }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="absolute right-3 top-[max(0.75rem,env(safe-area-inset-top))] z-10 min-h-11 min-w-11 text-[0.68rem] tracking-[0.2em] uppercase text-gold"
          >
            Close
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onPrev();
            }}
            className="absolute left-2 top-1/2 z-10 inline-flex min-h-12 min-w-12 -translate-y-1/2 items-center justify-center text-2xl text-gold sm:left-3"
            aria-label="Previous image"
          >
            ←
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onNext();
            }}
            className="absolute right-2 top-1/2 z-10 inline-flex min-h-12 min-w-12 -translate-y-1/2 items-center justify-center text-2xl text-gold sm:right-3"
            aria-label="Next image"
          >
            →
          </button>

          <motion.figure
            className="relative w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative h-[68svh] w-full overflow-hidden bg-charcoal sm:h-[74vh]">
              <Image
                src={encodeSrc(item.src)}
                alt={item.alt}
                fill
                className="object-contain"
                sizes="100vw"
                quality={80}
                priority
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-mist">
              <span className="font-display tracking-[0.14em]">{item.caption}</span>
              <span className="shrink-0 text-[0.68rem] tracking-[0.2em] uppercase text-gold">
                {index + 1} / {items.length}
              </span>
            </figcaption>
          </motion.figure>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
