"use client";

import { motion } from "framer-motion";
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

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export default function Testimonials() {
  return (
    <section className="py-24 md:py-36 bg-[#1A1A1A]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          className="mb-16"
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

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={item}
              className="border border-[#C9B99A]/20 p-8 flex flex-col gap-6"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Icon
                    key={s}
                    icon="lucide:star"
                    width={12}
                    className="text-[#C9B99A]"
                    style={{ fill: "#C9B99A" }}
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-[family-name:var(--font-cormorant)] font-light text-[1.1rem] italic leading-relaxed text-[#FAF8F5] flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Separator */}
              <span className="rule-gold" />

              {/* Author */}
              <div>
                <p className="font-[family-name:var(--font-jost)] font-light text-xs text-[#FAF8F5] tracking-[0.05em]">
                  {t.author}
                </p>
                <p className="font-[family-name:var(--font-jost)] font-light text-[0.7rem] text-[#B5A595] mt-1">
                  {t.project}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
