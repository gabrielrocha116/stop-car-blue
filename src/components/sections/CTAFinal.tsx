import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function CTAFinal() {
  return (
    <section id="contato" className="relative overflow-hidden py-28 sm:py-36">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[50vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[160px]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,transparent_0%,var(--color-bg)_100%)]"
      />

      <div className="relative mx-auto max-w-3xl px-6 text-center sm:px-8">
        <Reveal>
          <h2 className="glow-text font-display text-5xl uppercase leading-[0.92] tracking-wide text-fg text-balance sm:text-6xl md:text-7xl">
            Agende hoje mesmo a revisão do seu veículo.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-6 max-w-lg text-balance leading-relaxed text-fg-muted">
            Fale agora com nossa equipe e garanta atenção especializada para o
            seu carro, com transparência do início ao fim.
          </p>
        </Reveal>
        <Reveal delay={0.24} className="mt-10 flex justify-center">
          <WhatsAppButton size="lg" label="Chamar no WhatsApp agora" />
        </Reveal>
      </div>
    </section>
  );
}
