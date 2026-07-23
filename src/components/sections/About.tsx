import Image from "next/image";
import { Target, Eye, Gem } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { GlowCard } from "@/components/ui/GlowCard";

const pillars = [
  {
    icon: Target,
    title: "Missão",
    text: "Entregar manutenção automotiva de precisão, com transparência e respeito ao tempo e ao investimento de cada cliente.",
  },
  {
    icon: Eye,
    title: "Visão",
    text: "Ser a referência em oficinas especializadas para carros esportivos e importados no Brasil.",
  },
  {
    icon: Gem,
    title: "Valores",
    text: "Excelência técnica, transparência radical, respeito ao cliente e paixão genuína por carros de performance.",
  },
];

export function About() {
  return (
    <section id="sobre" className="section-shell">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <Reveal>
          <div className="metal-border relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src="/images/gallery/gallery-wide-fascia.jpg"
              alt="Carro esportivo laranja dentro da oficina Stop Car Blu"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 className="font-display text-4xl uppercase leading-[0.95] tracking-wide text-fg sm:text-5xl">
              Paixão por carros,
              <br />
              rigor de <span className="text-accent">engenharia</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-lg text-balance leading-relaxed text-fg-muted">
              A Stop Car Blu nasceu da paixão por carros esportivos e da
              exigência técnica que esses veículos merecem. Reunimos uma
              equipe especializada, equipamentos de diagnóstico de ponta e um
              ambiente pensado para tratar cada carro como único —
              porque para nós, ele é.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.2 + i * 0.08}>
                <GlowCard className="h-full p-5">
                  <p.icon className="mb-3 size-5 text-accent" strokeWidth={1.75} />
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-fg">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                    {p.text}
                  </p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
