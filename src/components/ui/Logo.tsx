import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative h-8 w-11 overflow-hidden rounded-md bg-[#1a1512]">
        <Image
          src="/images/brand-mark.jpg"
          alt=""
          fill
          sizes="44px"
          className="object-cover opacity-90 mix-blend-screen"
        />
      </span>
      <span className="font-display text-2xl uppercase leading-none tracking-wide text-fg">
        Stop Car <span className="text-accent">Blu</span>
      </span>
    </span>
  );
}
