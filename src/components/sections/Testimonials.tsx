"use client";

import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i + 1) % testimonials.length), []);
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length),
    []
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5500);
    return () => clearInterval(id);
  }, [paused, next]);

  const t = testimonials[index];

  return (
    <section
      id="depoimentos"
      className="section-shell"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          align="center"
          title="Quem confia, recomenda"
          className="mx-auto"
        />

        <div className="relative mt-14">
          <div className="metal-border relative overflow-hidden rounded-3xl p-8 sm:p-12">
            <Quote className="mx-auto size-9 text-accent/40" />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <div className="mt-6 flex justify-center gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-fg sm:text-xl">
                  “{t.quote}”
                </p>
                <div className="mt-7">
                  <p className="font-heading text-base font-semibold text-fg">{t.name}</p>
                  <p className="text-sm text-fg-muted">{t.car}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={prev}
            aria-label="Depoimento anterior"
            className="absolute left-0 top-1/2 hidden -translate-x-6 -translate-y-1/2 items-center justify-center rounded-full border border-line-soft bg-card p-3 text-fg-muted transition-colors hover:border-accent/40 hover:text-accent sm:flex"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Próximo depoimento"
            className="absolute right-0 top-1/2 hidden translate-x-6 -translate-y-1/2 items-center justify-center rounded-full border border-line-soft bg-card p-3 text-fg-muted transition-colors hover:border-accent/40 hover:text-accent sm:flex"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((item, i) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ver depoimento de ${item.name}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === index ? "w-8 bg-accent" : "w-1.5 bg-line-soft hover:bg-fg-muted"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
