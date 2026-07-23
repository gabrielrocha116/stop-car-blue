"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/lib/data";

export function Process() {
  return (
    <section id="processo" className="section-shell bg-bg-soft">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          title="Um processo claro do início ao fim"
          description="Cinco etapas para garantir precisão técnica e total transparência em cada serviço."
        />

        <div className="relative mt-16">
          <div className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-line-soft to-transparent lg:block" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "left" }}
            className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-accent via-accent/60 to-transparent lg:block"
          />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={i * 0.1} className="relative">
                  <div className="relative z-10 mb-6 flex size-14 items-center justify-center rounded-full border border-accent/30 bg-bg font-display text-xl text-accent">
                    {step.number}
                  </div>
                  <Icon className="mb-3 size-5 text-accent/70" strokeWidth={1.75} />
                  <h3 className="font-heading text-lg font-semibold text-fg">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                    {step.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
