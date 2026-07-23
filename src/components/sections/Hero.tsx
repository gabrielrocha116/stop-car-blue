"use client";

import { useEffect, useRef } from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Calendar, ChevronDown, FileText } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/MagneticButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { whatsappHref } from "@/lib/site";

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) videoRef.current?.pause();
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-bg"
    >
      <div className="absolute inset-0">
        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 3.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/hero-poster.jpg"
            className="h-full w-full object-cover object-[68%_center] sm:object-[62%_center]"
          >
            <source src="/videos/hero-360.mp4" type="video/mp4" />
          </video>
          <span className="sr-only">
            Vídeo em loop de um carro esportivo laranja em ambiente de oficina
          </span>
        </motion.div>

        {/* Legibility + brand grading over the photo */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/75 to-bg/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/60" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_15%_100%,rgba(0,0,0,0.5),transparent_55%)]" />

        {/* Orange glow tracking the car on the right */}
        <div
          aria-hidden
          className="animate-glow-pulse absolute right-[-10%] top-1/2 h-[70vh] w-[50vw] -translate-y-1/2 rounded-full bg-accent/25 blur-[120px]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(120deg,transparent_60%,rgba(255,106,32,0.08)_100%)]"
        />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 sm:px-8 lg:px-10"
      >
        <div className="max-w-2xl">
          <motion.h1
            variants={item}
            className="glow-text font-display text-[15vw] uppercase leading-[0.88] tracking-wide text-fg text-balance sm:text-6xl md:text-7xl lg:text-[5.5rem]"
          >
            A excelência que
            <br />
            seu carro <span className="text-accent">merece.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-lg text-balance text-base leading-relaxed text-fg-muted sm:text-lg"
          >
            Na Stop Car Blu cada veículo recebe atenção especializada,
            equipamentos modernos e profissionais experientes para entregar
            segurança, desempenho e confiança.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Button asChild size="lg">
                <a href={whatsappHref("Olá! Quero agendar uma revisão para meu carro.")} target="_blank" rel="noopener noreferrer">
                  <Calendar className="size-5" />
                  Agendar Revisão
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild variant="outline" size="lg">
                <a href="#servicos">
                  <FileText className="size-5" />
                  Solicitar Orçamento
                </a>
              </Button>
            </Magnetic>
            <WhatsAppButton size="lg" label="Chamar no WhatsApp" />
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#diferenciais"
        aria-label="Rolar para a próxima seção"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-fg-muted/80 transition-colors hover:text-accent"
      >
        <span className="font-heading text-[11px] uppercase tracking-[0.3em]">Role</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="size-5" />
        </motion.span>
      </motion.a>

      <div className="absolute bottom-0 right-8 z-10 hidden items-center gap-2 pb-8 font-heading text-xs uppercase tracking-[0.25em] text-fg-muted/60 lg:flex">
        Precisão em cada detalhe
        <ArrowRight className="size-3.5" />
      </div>
    </section>
  );
}
