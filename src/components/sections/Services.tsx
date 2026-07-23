"use client";

import { useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlowCard } from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { services, type Service } from "@/lib/data";

export function Services() {
  const [active, setActive] = useState<Service | null>(null);

  return (
    <section id="servicos" className="section-shell">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          title="Manutenção completa, sem meio-termo"
          description="Do óleo à eletrônica embarcada — cada serviço é executado com o rigor que carros de alta performance exigem."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.slug} delay={(i % 3) * 0.07}>
                <GlowCard className="group h-full w-full text-left">
                  <button
                    type="button"
                    onClick={() => setActive(service)}
                    className="flex h-full w-full flex-col text-left"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={service.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 33vw, 90vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                      <div className="absolute left-4 top-4 inline-flex size-11 items-center justify-center rounded-lg border border-white/15 bg-black/40 text-accent backdrop-blur-sm">
                        <Icon className="size-5" strokeWidth={1.75} />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-heading text-lg font-semibold text-fg">
                        {service.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">
                        {service.short}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-wide text-accent">
                        Saiba mais
                        <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </button>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Dialog.Root open={!!active} onOpenChange={(v) => !v && setActive(null)}>
        <AnimatePresence>
          {active && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm"
                />
              </Dialog.Overlay>
              <Dialog.Content asChild forceMount aria-describedby={undefined}>
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="fixed left-1/2 top-1/2 z-[101] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-line-soft bg-card shadow-2xl"
                >
                  {active && (
                    <>
                      <div className="relative aspect-[16/9]">
                        <Image
                          src={active.image}
                          alt=""
                          fill
                          sizes="500px"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                        <Dialog.Close className="absolute right-4 top-4 inline-flex size-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-fg backdrop-blur-sm transition-colors hover:bg-black/70">
                          <X className="size-4" />
                        </Dialog.Close>
                      </div>
                      <div className="p-6 sm:p-8">
                        <Dialog.Title className="font-display text-3xl uppercase tracking-wide text-fg">
                          {active.title}
                        </Dialog.Title>
                        <Dialog.Description className="mt-3 text-sm leading-relaxed text-fg-muted">
                          {active.description}
                        </Dialog.Description>
                        <ul className="mt-5 space-y-2.5">
                          {active.highlights.map((h) => (
                            <li key={h} className="flex items-center gap-2.5 text-sm text-fg">
                              <Check className="size-4 shrink-0 text-accent" strokeWidth={2.5} />
                              {h}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-7">
                          <WhatsAppButton
                            className="w-full"
                            magnetic={false}
                            message={`Olá! Quero saber mais sobre o serviço de ${active.title}.`}
                            label="Solicitar este serviço"
                          />
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </section>
  );
}
