"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type BezierTuple = [number, number, number, number];
const ease: BezierTuple = [0.22, 1, 0.36, 1];

function FadeUp({
  children,
  delay = 0,
  className,
  as = "div",
  fadeOnly = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "h1" | "p" | "span";
  fadeOnly?: boolean;
}) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: fadeOnly ? 0 : 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </Tag>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Positive y = image drifts down relative to section = appears slower than content
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section ref={sectionRef} className="relative w-full h-screen min-h-[600px]">

      {/* ── DESKTOP: Split layout ── */}
      <div className="hidden md:flex h-full">
        {/* Left pane */}
        <div className="relative flex flex-col justify-between w-[45%] lg:w-[42%] h-full bg-[#FAF8F5] px-12 lg:px-16 pt-28 pb-14">
          <div className="flex flex-col gap-8">
            <motion.span
              className="rule-gold"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              style={{ originX: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            />

            <FadeUp
              as="h1"
              delay={0.3}
              className="font-[family-name:var(--font-cormorant)] font-light text-[3.2rem] lg:text-[3.8rem] xl:text-[4.4rem] leading-[1.08] text-[#1A1A1A]"
            >
              Votre appartement mérite
              <br />
              d&apos;être une œuvre
            </FadeUp>

            <FadeUp
              as="p"
              delay={0.6}
              className="font-[family-name:var(--font-jost)] font-light text-sm leading-relaxed text-[#8B7D6B] max-w-[280px]"
            >
              Studio Mora conçoit des intérieurs parisiens sur-mesure,
              <br />
              alliant esthétique et fonctionnalité.
            </FadeUp>

            <FadeUp delay={0.9} fadeOnly className="flex flex-col gap-4">
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-noir inline-block"
              >
                Parlez-moi de votre projet
              </button>
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="font-[family-name:var(--font-jost)] font-light text-[0.7rem] tracking-[0.1em] text-[#8B7D6B] hover:text-[#1A1A1A] transition-colors border-b border-[#C9B99A]/30 pb-0.5 self-start"
              >
                Ou commencer par une consultation 1h, sans engagement →
              </button>
            </FadeUp>
          </div>

          <FadeUp
            as="p"
            delay={1.1}
            className="font-[family-name:var(--font-jost)] font-light text-[0.65rem] tracking-[0.18em] uppercase text-[#B5A595]"
          >
            Paris 9ème · Studio Mora
          </FadeUp>
        </div>

        {/* Right pane — Ken Burns + parallax */}
        <div className="relative flex-1 h-full overflow-hidden">
          {/* Container starts 100px above parent to absorb positive-y parallax */}
          <motion.div
            className="absolute left-0 right-0"
            style={{
              y: imageY,
              top: -100,
              height: "calc(100% + 200px)",
            }}
          >
            <motion.div
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 3.0, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src="/images/hero.png"
                alt="Appartement parisien rénovation Studio Mora"
                fill
                priority
                sizes="55vw"
                className="object-cover object-center"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── MOBILE: Full-screen with overlay ── */}
      <div className="md:hidden relative h-full w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.png"
            alt="Appartement parisien rénovation Studio Mora"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/60 via-[#1A1A1A]/40 to-[#1A1A1A]/70" />

        <div className="relative z-10 h-full flex flex-col justify-end px-7 pb-16 pt-28">
          <motion.span
            className="rule-gold mb-6"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            style={{ originX: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          />

          <FadeUp
            as="h1"
            delay={0.3}
            className="font-[family-name:var(--font-cormorant)] font-light text-[2.8rem] leading-[1.08] text-white mb-5"
          >
            Votre appartement mérite
            <br />
            d&apos;être une œuvre
          </FadeUp>

          <FadeUp
            as="p"
            delay={0.6}
            className="font-[family-name:var(--font-jost)] font-light text-sm leading-relaxed text-white/70 mb-8"
          >
            Studio Mora conçoit des intérieurs parisiens sur-mesure,
            <br />
            alliant esthétique et fonctionnalité.
          </FadeUp>

          <FadeUp delay={0.9} fadeOnly className="flex flex-col gap-4">
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-block bg-[#1A1A1A]/80 backdrop-blur-sm text-white border border-white/20 px-8 py-4 text-[0.7rem] tracking-[0.15em] uppercase font-light transition-all hover:bg-[#C9B99A] hover:border-[#C9B99A] hover:text-[#1A1A1A]"
            >
              Parlez-moi de votre projet
            </button>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="font-[family-name:var(--font-jost)] font-light text-[0.7rem] tracking-[0.08em] text-white/60 hover:text-white/90 transition-colors border-b border-white/20 pb-0.5 self-start"
            >
              Ou commencer par une consultation 1h, sans engagement →
            </button>
          </FadeUp>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        <span className="font-[family-name:var(--font-jost)] text-[0.6rem] tracking-[0.2em] uppercase text-[#B5A595]">
          Découvrir
        </span>
        <motion.span
          className="block w-[1px] h-8 bg-[#C9B99A] origin-top"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
