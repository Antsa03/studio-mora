"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="propos" className="py-24 md:py-36 bg-[#1A1A1A]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-20 items-center">
          {/* Image side */}
          <motion.div
            className="relative aspect-[3/4] overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/images/about.jpg"
              alt="Studio Mora — Architecte d'intérieur"
              fill
              sizes="50vw"
              className="object-cover"
            />
            {/* Gold border accent */}
            <div className="absolute bottom-0 right-0 w-16 h-16 border-r border-b border-[#C9B99A]" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="block w-10 h-[1px] bg-[#C9B99A] mb-8" />

            <h2 className="font-[family-name:var(--font-cormorant)] font-light text-[2.2rem] md:text-[3rem] text-[#FAF8F5] leading-tight mb-6">
              Chaque espace a une âme, on l&apos;aide à s&apos;exprimer
            </h2>

            <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#B5A595] leading-relaxed mb-6">
              Je suis architecte d&apos;intérieur indépendante, basée à Paris
              9ème. Depuis 8 ans, j&apos;aide des particuliers, souvent
              dépassés par l&apos;ampleur du projet, souvent paralysés par les
              choix, à transformer leur appartement en l&apos;espace dont ils
              ont toujours rêvé.
            </p>

            <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#B5A595] leading-relaxed mb-10">
              Je crois que l&apos;intérieur parfait n&apos;est pas celui
              qu&apos;on trouve dans les magazines. C&apos;est celui qui vous
              ressemble, qui dit quelque chose de vous, et dans lequel vous
              vous sentez enfin chez vous.
            </p>

            {/* Signature */}
            <p className="font-[family-name:var(--font-cormorant)] italic font-light text-[1.4rem] text-[#C9B99A] mb-10">
              Studio Mora, Paris
            </p>

            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-outline border-[#C9B99A] text-[#C9B99A] hover:bg-[#C9B99A] hover:text-[#1A1A1A]"
            >
              Me contacter
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
