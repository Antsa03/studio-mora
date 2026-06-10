"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";

const steps = [
  {
    number: "01",
    title: "Première rencontre",
    description:
      "Un appel ou une consultation pour comprendre votre projet, vos envies, vos contraintes. On parle budget, délais et ambitions, sans engagement.",
  },
  {
    number: "02",
    title: "Proposition créative",
    description:
      "Moodboard, plans d'aménagement, palette de matières. Une vision claire et cohérente de votre futur espace, avant de commencer les travaux.",
  },
  {
    number: "03",
    title: "Coordination & Suivi",
    description:
      "Je sélectionne et coordonne les artisans, gère le planning et les imprévus. Vous recevez des points d'avancement réguliers, sans avoir à gérer le chantier.",
  },
  {
    number: "04",
    title: "Livraison",
    description:
      "Votre appartement, tel que vous l'aviez imaginé. Visite de réception, ajustements finaux, mise en scène. Un espace prêt à vivre.",
  },
];

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function Process() {
  const [openStep, setOpenStep] = useState<string | null>(null);

  return (
    <section className="py-24 md:py-36 bg-[#EDE5D8]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          className="mb-16 md:mb-20"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          <span className="rule-gold mb-6" />
          <h2 className="font-[family-name:var(--font-cormorant)] font-light text-[2.4rem] md:text-[3.2rem] text-[#1A1A1A] leading-tight mt-6">
            Vous n&apos;aurez rien à gérer
          </h2>
          <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#8B7D6B] mt-4 max-w-md leading-relaxed">
            De la première rencontre à la livraison, je prends tout en charge.
            Votre seul rôle : choisir ce que vous aimez.
          </p>
        </motion.div>

        {/* ── DESKTOP : layout vertical avec ligne ── */}
        <div className="hidden md:block relative">
          <div className="absolute left-[2.5rem] top-0 bottom-0 w-[1px] bg-[#C9B99A]/30" />
          <div className="space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                className="relative flex gap-12 pb-14 last:pb-0"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.12, ease }}
              >
                <div className="shrink-0 relative z-10 w-10 h-10 flex items-center justify-center bg-[#1A1A1A]">
                  <span className="font-[family-name:var(--font-jost)] font-light text-[0.6rem] tracking-[0.15em] text-[#C9B99A]">
                    {step.number}
                  </span>
                </div>
                <div className="pt-1">
                  <h3 className="font-[family-name:var(--font-cormorant)] font-light text-[1.8rem] text-[#1A1A1A] mb-3">
                    {step.title}
                  </h3>
                  <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#8B7D6B] leading-relaxed max-w-[480px]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── MOBILE : accordion ── */}
        <div className="md:hidden divide-y divide-[#C9B99A]/20">
          {steps.map((step, i) => {
            const isOpen = openStep === step.number;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease }}
              >
                <button
                  onClick={() => setOpenStep(isOpen ? null : step.number)}
                  className="w-full flex items-center gap-5 py-5 text-left"
                >
                  <span className="shrink-0 w-9 h-9 flex items-center justify-center bg-[#1A1A1A]">
                    <span className="font-[family-name:var(--font-jost)] font-light text-[0.6rem] tracking-[0.15em] text-[#C9B99A]">
                      {step.number}
                    </span>
                  </span>
                  <h3 className="flex-1 font-[family-name:var(--font-cormorant)] font-light text-[1.4rem] text-[#1A1A1A] leading-tight">
                    {step.title}
                  </h3>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25, ease }}
                    className="shrink-0 text-[#C9B99A]"
                  >
                    <Icon icon="lucide:plus" width={16} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease }}
                      className="overflow-hidden"
                    >
                      <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#8B7D6B] leading-relaxed pb-5 pl-14">
                        {step.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-noir"
          >
            Démarrer mon projet
          </button>
        </motion.div>
      </div>
    </section>
  );
}
