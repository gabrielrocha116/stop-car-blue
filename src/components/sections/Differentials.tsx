import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlowCard } from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";
import { differentials } from "@/lib/data";

export function Differentials() {
  return (
    <section id="diferenciais" className="section-shell">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          title="Padrão de excelência em cada detalhe"
          description="Unimos tecnologia, expertise técnica e transparência para entregar uma experiência de manutenção à altura do seu carro."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map((d, i) => {
            const Icon = d.icon;
            return (
              <Reveal key={d.title} delay={(i % 3) * 0.08}>
                <GlowCard className="h-full p-7">
                  <div className="mb-6 inline-flex size-14 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.08] text-accent">
                    <Icon className="size-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-fg">
                    {d.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">
                    {d.description}
                  </p>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
