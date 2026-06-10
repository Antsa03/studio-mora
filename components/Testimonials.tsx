"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";

const testimonials = [
  {
    quote:
      "Studio Mora a transformé notre appartement haussmannien en un espace qui nous ressemble vraiment. La direction artistique était impeccable, chaque détail a été pensé avec soin. Une expérience remarquable.",
    author: "Sophie & Thomas M.",
    project: "Rénovation complète · 110 m² · Paris 9ème",
    rating: 5,
  },
  {
    quote:
      "J'avais un budget précis et beaucoup de doutes. En une seule consultation en ligne, j'ai eu des réponses concrètes et une feuille de route claire pour aménager mon studio. Efficace, précise, et vraiment à l'écoute.",
    author: "Camille D.",
    project: "Conseil en ligne · Studio 28 m²",
    rating: 5,
  },
  {
    quote:
      "Ce qui m'a séduit, c'est la capacité à jongler entre nos goûts parfois opposés pour créer quelque chose d'harmonieux. Le chantier s'est déroulé sans stress de notre côté, tout était coordonné.",
    author: "Jean-Marc & Isabelle R.",
    project: "Rénovation & décoration · 85 m² · Paris 17ème",
    rating: 5,
  },
];

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const cardVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 48 : -48, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -48 : 48, opacity: 0 }),
};

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };
  const prev = () => go((current - 1 + testimonials.length) % testimonials.length);
  const next = () => go((current + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="py-24 md:py-36 bg-[#1A1A1A]">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          <span className="rule-gold mb-6" />
          <h2 className="font-[family-name:var(--font-cormorant)] font-light text-[2.4rem] md:text-[3.2rem] text-[#FAF8F5] leading-tight mt-6">
            Ils ont sauté le pas
          </h2>
        </motion.div>

        {/* Card */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease }}
              className="border border-[#C9B99A]/20 p-8 md:p-12 flex flex-col gap-7"
            >
              {/* Stars */}
              <div className="flex items-center gap-1.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <svg
                    key={s}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    className={s < t.rating ? "text-[#C9B99A]" : "text-[#C9B99A]/25"}
                    fill="currentColor"
                  >
                    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                  </svg>
                ))}
                <span className="ml-2 font-[family-name:var(--font-jost)] font-light text-[0.65rem] tracking-[0.15em] text-[#C9B99A] uppercase">
                  {t.rating}/5
                </span>
              </div>

              {/* Quote */}
              <blockquote className="font-[family-name:var(--font-cormorant)] font-light text-[1.2rem] md:text-[1.35rem] italic leading-relaxed text-[#FAF8F5]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Separator */}
              <span className="rule-gold" />

              {/* Author */}
              <div>
                <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#FAF8F5] tracking-[0.05em]">
                  {t.author}
                </p>
                <p className="font-[family-name:var(--font-jost)] font-light text-[0.7rem] text-[#B5A595] mt-1">
                  {t.project}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-8">
          {/* Dot indicators */}
          <div className="flex items-center gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                aria-label={`Témoignage ${i + 1}`}
                className={`h-[1px] transition-all duration-400 ${
                  i === current ? "w-8 bg-[#C9B99A]" : "w-3 bg-[#C9B99A]/30"
                }`}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex gap-3">
            <button
              onClick={prev}
              aria-label="Précédent"
              className="w-10 h-10 border border-[#C9B99A]/30 flex items-center justify-center text-[#C9B99A] hover:border-[#C9B99A] hover:bg-[#C9B99A]/10 transition-all duration-300"
            >
              <Icon icon="lucide:arrow-left" width={15} />
            </button>
            <button
              onClick={next}
              aria-label="Suivant"
              className="w-10 h-10 border border-[#C9B99A]/30 flex items-center justify-center text-[#C9B99A] hover:border-[#C9B99A] hover:bg-[#C9B99A]/10 transition-all duration-300"
            >
              <Icon icon="lucide:arrow-right" width={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
