import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { stats } from "@/lib/data";

export function Stats() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-bg-soft py-16 sm:py-20">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[40vh] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[140px]"
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 sm:px-8 lg:grid-cols-4 lg:px-10">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="text-center lg:text-left">
            <div className="font-display text-5xl text-accent sm:text-6xl">
              <Counter
                value={stat.value}
                suffix={stat.suffix}
                decimals={Number.isInteger(stat.value) ? 0 : 1}
              />
            </div>
            <p className="mt-2 font-heading text-sm uppercase tracking-[0.15em] text-fg-muted">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
