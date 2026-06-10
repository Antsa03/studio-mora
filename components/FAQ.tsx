"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";

const faqs = [
  {
    q: "Dans quels arrondissements intervenez-vous ?",
    a: "J'interviens principalement à Paris intra-muros et en petite couronne (Neuilly, Boulogne, Vincennes…). Pour les projets en dehors de cette zone, contactez-moi, chaque demande est étudiée.",
  },
  {
    q: "Quel est le budget minimum pour une rénovation complète ?",
    a: "Un projet de rénovation complète démarre généralement à partir de 800 €/m² (hors mobilier). Pour les petites surfaces ou les missions de conseil, la consultation en ligne à l'heure est une entrée accessible sans engagement.",
  },
  {
    q: "Combien de temps dure un projet de rénovation ?",
    a: "Entre la première rencontre et la livraison : 3 à 6 mois en moyenne, selon la surface et l'ampleur des travaux. Le planning détaillé est défini dès la phase de proposition créative.",
  },
  {
    q: "Comment se passe le suivi de chantier ?",
    a: "Je coordonne l'ensemble des artisans et vous transmets des points d'avancement réguliers (photos, comptes-rendus). Vous n'avez pas à gérer le chantier au quotidien : c'est précisément mon rôle.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-36 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          >
            <span className="rule-gold mb-6" />
            <h2 className="font-[family-name:var(--font-cormorant)] font-light text-[2.4rem] md:text-[3.2rem] text-[#1A1A1A] leading-tight mt-6">
              Ce que vous vous demandez
              <br />
              sûrement
            </h2>
            <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#8B7D6B] mt-4 max-w-xs leading-relaxed">
              Les vraies questions, avec les vraies réponses.
            </p>
          </motion.div>

          {/* Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="divide-y divide-[#C9B99A]/20"
          >
            {faqs.map((faq, i) => (
              <div key={i}>
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-[family-name:var(--font-cormorant)] font-light text-[1.15rem] text-[#1A1A1A] leading-snug">
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: open === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 text-[#C9B99A]"
                  >
                    <Icon icon="lucide:plus" width={16} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                      className="overflow-hidden"
                    >
                      <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#8B7D6B] leading-relaxed pb-6">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
