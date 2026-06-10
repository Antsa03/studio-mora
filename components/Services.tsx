"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const services = [
  {
    icon: "lucide:building-2",
    number: "01",
    title: "Rénovation complète",
    subtitle: "D'appartement",
    description:
      "Votre appartement tel que vous l'imaginez, sans gérer un seul artisan. Je pilote tout, de l'esquisse à la remise des clés.",
    features: [
      "Diagnostic et plans 3D",
      "Sélection et suivi des artisans",
      "Coordination complète du chantier",
    ],
    cta: "En savoir plus",
    href: "/services#renovation",
  },
  {
    icon: "lucide:sofa",
    number: "02",
    title: "Décoration",
    subtitle: "& Aménagement",
    description:
      "Un espace où chaque matière, chaque lumière a une raison d'être. Je ne décore pas. Je compose.",
    features: [
      "Moodboard et palette de couleurs",
      "Sélection mobilier & luminaires",
      "Mise en scène et styling",
    ],
    cta: "En savoir plus",
    href: "/services#decoration",
  },
  {
    icon: "lucide:video",
    number: "03",
    title: "Conseil en ligne",
    subtitle: "1h de consultation",
    description:
      "Bloqué·e sur votre projet ? En 1h de visio, vous repartez avec un plan d'action clair et l'envie de vous lancer.",
    features: [
      "Session visio 60 minutes",
      "Compte-rendu personnalisé",
      "Sans engagement, 100% en ligne",
    ],
    cta: "Réserver une session",
    href: "/#contact",
    scrollTo: "contact",
    featured: true,
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const card = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
};

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-36 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <motion.div
          className="mb-16 md:mb-20"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          <span className="rule-gold mb-6" />
          <h2 className="font-[family-name:var(--font-cormorant)] font-light text-[2.4rem] md:text-[3.2rem] text-[#1A1A1A] leading-tight mt-6">
            L&apos;appartement que vous imaginez,
            <br />
            enfin.
          </h2>
          <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#8B7D6B] mt-4 max-w-md leading-relaxed">
            Trois façons de travailler ensemble. Quel que soit votre point de
            départ.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {services.map((service) => (
            <motion.div
              key={service.number}
              variants={card}
              whileHover={{
                y: -6,
                scale: 1.02,
                boxShadow: "0 16px 48px rgba(26,26,26,0.12)",
                transition: { duration: 0.3, ease: "easeOut" },
              }}
              className={`group relative flex flex-col p-8 md:p-10 border ${
                service.featured
                  ? "bg-[#1A1A1A] border-[#1A1A1A]"
                  : "bg-white border-[#EDE5D8] hover:border-[#C9B99A]"
              }`}
            >
              {/* Number */}
              <span
                className={`font-[family-name:var(--font-jost)] font-light text-[0.65rem] tracking-[0.2em] uppercase mb-6 ${
                  service.featured ? "text-[#C9B99A]" : "text-[#B5A595]"
                }`}
              >
                {service.number}
              </span>

              {/* Icon */}
              <div
                className={`mb-6 ${
                  service.featured ? "text-[#C9B99A]" : "text-[#C9B99A]"
                }`}
              >
                <Icon icon={service.icon} width={28} />
              </div>

              {/* Title */}
              <h3
                className={`font-[family-name:var(--font-cormorant)] font-light text-[1.7rem] leading-tight mb-1 ${
                  service.featured ? "text-[#FAF8F5]" : "text-[#1A1A1A]"
                }`}
              >
                {service.title}
              </h3>
              <p
                className={`font-[family-name:var(--font-cormorant)] italic font-light text-[1.1rem] mb-5 ${
                  service.featured ? "text-[#C9B99A]" : "text-[#8B7D6B]"
                }`}
              >
                {service.subtitle}
              </p>

              {/* Description */}
              <p
                className={`font-[family-name:var(--font-jost)] font-light text-[0.82rem] leading-relaxed mb-7 flex-1 ${
                  service.featured ? "text-[#B5A595]" : "text-[#8B7D6B]"
                }`}
              >
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-8">
                {service.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-start gap-2 font-[family-name:var(--font-jost)] font-light text-xs ${
                      service.featured ? "text-[#FAF8F5]/70" : "text-[#8B7D6B]"
                    }`}
                  >
                    <span className="mt-1.5 block w-3 h-[1px] bg-[#C9B99A] shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              {"scrollTo" in service ? (
                <button
                  onClick={() => document.getElementById(service.scrollTo as string)?.scrollIntoView({ behavior: "smooth" })}
                  className={`self-start font-[family-name:var(--font-jost)] font-light text-[0.7rem] tracking-[0.15em] uppercase border-b pb-0.5 transition-colors duration-300 ${
                    service.featured
                      ? "text-[#C9B99A] border-[#C9B99A]/40 hover:border-[#C9B99A]"
                      : "text-[#1A1A1A] border-[#1A1A1A]/30 hover:border-[#1A1A1A]"
                  }`}
                >
                  {service.cta} →
                </button>
              ) : (
                <Link
                  href={service.href}
                  prefetch={false}
                  className={`self-start font-[family-name:var(--font-jost)] font-light text-[0.7rem] tracking-[0.15em] uppercase border-b pb-0.5 transition-colors duration-300 ${
                    service.featured
                      ? "text-[#C9B99A] border-[#C9B99A]/40 hover:border-[#C9B99A]"
                      : "text-[#1A1A1A] border-[#1A1A1A]/30 hover:border-[#1A1A1A]"
                  }`}
                >
                  {service.cta} →
                </Link>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-noir"
          >
            Discuter de mon projet
          </button>
        </motion.div>
      </div>
    </section>
  );
}
