"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { galleryImages } from "@/lib/data";
import { cn } from "@/lib/utils";

const spanClass: Record<string, string> = {
  wide: "sm:col-span-2 aspect-[16/10]",
  tall: "row-span-2 aspect-[3/4]",
  normal: "aspect-[4/3]",
};

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(
    () => setIndex((i) => (i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length)),
    []
  );
  const next = useCallback(
    () => setIndex((i) => (i === null ? null : (i + 1) % galleryImages.length)),
    []
  );

  useEffect(() => {
    if (index === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, prev, next]);

  const active = index !== null ? galleryImages[index] : null;

  return (
    <section id="galeria" className="section-shell bg-bg-soft">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          title="O carro, em detalhe"
          description="Cada ângulo revela o cuidado com que tratamos os veículos que passam pela Stop Car Blu."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[minmax(0,1fr)] lg:grid-cols-4">
          {galleryImages.map((img, i) => (
            <Reveal key={img.src} delay={(i % 4) * 0.06} className={cn(spanClass[img.span])}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative h-full w-full overflow-hidden rounded-2xl border border-line"
                aria-label={`Ampliar imagem: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 45vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/30" />
                <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="inline-flex size-11 items-center justify-center rounded-full border border-white/30 bg-black/40 text-fg backdrop-blur-sm">
                    <ZoomIn className="size-5" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog.Root open={index !== null} onOpenChange={(v) => !v && close()}>
        <AnimatePresence>
          {active && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md"
                />
              </Dialog.Overlay>
              <Dialog.Content
                asChild
                forceMount
                aria-describedby={undefined}
                onOpenAutoFocus={(e) => e.preventDefault()}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="fixed inset-0 z-[101] flex items-center justify-center p-4 sm:p-10"
                >
                  <Dialog.Title className="sr-only">{active.alt}</Dialog.Title>
                  <div className="relative aspect-[4/3] w-full max-w-4xl">
                    <Image
                      src={active.src}
                      alt={active.alt}
                      fill
                      sizes="90vw"
                      className="object-contain"
                    />
                  </div>

                  <Dialog.Close className="absolute right-5 top-5 inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-fg backdrop-blur-sm transition-colors hover:bg-black/70">
                    <X className="size-5" />
                  </Dialog.Close>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Imagem anterior"
                    className="absolute left-3 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-fg backdrop-blur-sm transition-colors hover:bg-black/70 sm:left-6"
                  >
                    <ChevronLeft className="size-6" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Próxima imagem"
                    className="absolute right-3 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-fg backdrop-blur-sm transition-colors hover:bg-black/70 sm:right-6"
                  >
                    <ChevronRight className="size-6" />
                  </button>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </section>
  );
}
