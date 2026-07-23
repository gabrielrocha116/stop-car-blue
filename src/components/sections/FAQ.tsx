"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/lib/data";

export function FAQ() {
  return (
    <section id="faq" className="section-shell bg-bg-soft">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          align="center"
          title="Perguntas e respostas"
          className="mx-auto"
        />

        <Reveal delay={0.1} className="mt-14">
          <Accordion.Root type="single" collapsible className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <Accordion.Item
                key={faq.question}
                value={`item-${i}`}
                className="metal-border overflow-hidden rounded-2xl"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-base font-medium text-fg transition-colors hover:text-accent">
                    {faq.question}
                    <Plus className="size-5 shrink-0 text-accent transition-transform duration-300 group-data-[state=open]:rotate-45" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden px-6 text-sm leading-relaxed text-fg-muted data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <div className="pb-5">{faq.answer}</div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </Reveal>
      </div>
    </section>
  );
}
